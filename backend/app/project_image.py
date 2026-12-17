"""Find a preview image (og:image) for any public web page.

Used by the portfolio: give it a project's URL and it returns the image the
site advertises for link previews. Built to be safe on a public endpoint:

* only http/https, and only to public IP addresses (no SSRF into localhost,
  cloud metadata, or private networks - every redirect hop is re-checked)
* short timeouts, a response-size cap, and a max number of redirects
* results are cached in memory so each site is fetched at most once a day
"""

import asyncio
import ipaddress
import socket
import time
from html.parser import HTMLParser
from urllib.parse import urljoin, urlparse

import httpx

MAX_BYTES = 512 * 1024
MAX_REDIRECTS = 3
TIMEOUT = httpx.Timeout(8.0, connect=4.0)
HEADERS = {
    "User-Agent": "Mozilla/5.0 (compatible; PortfolioPreviewBot/1.0)",
    "Accept": "text/html,application/xhtml+xml",
}

HIT_TTL = 24 * 60 * 60  # found an image: remember for a day
MISS_TTL = 60 * 60  # found nothing: retry after an hour
CACHE_MAX = 500
_cache: dict[str, tuple[float, str | None]] = {}

# Checked in this order; first one present wins.
IMAGE_KEYS = (
    "og:image",
    "og:image:secure_url",
    "og:image:url",
    "twitter:image",
    "twitter:image:src",
)


class _MetaImageParser(HTMLParser):
    """Collect image-related <meta> tags; stop once <head> is over."""

    def __init__(self) -> None:
        super().__init__()
        self.found: dict[str, str] = {}
        self.done = False

    def handle_starttag(self, tag, attrs):
        if tag == "body":
            self.done = True
        if tag != "meta":
            return
        a = {k.lower(): (v or "") for k, v in attrs}
        key = (a.get("property") or a.get("name") or "").lower()
        content = a.get("content", "").strip()
        if key in IMAGE_KEYS and content:
            self.found.setdefault(key, content)

    def handle_endtag(self, tag):
        if tag == "head":
            self.done = True


def extract_image(html: str, base_url: str) -> str | None:
    parser = _MetaImageParser()
    try:
        for i in range(0, len(html), 8192):
            parser.feed(html[i : i + 8192])
            if parser.done:
                break
    except Exception:
        pass
    for key in IMAGE_KEYS:
        if key in parser.found:
            image = urljoin(base_url, parser.found[key])  # handles relative paths
            if urlparse(image).scheme in ("http", "https"):
                return image
    return None


def _is_public(ip_text: str) -> bool:
    ip = ipaddress.ip_address(ip_text)
    return not (
        ip.is_private
        or ip.is_loopback
        or ip.is_link_local
        or ip.is_multicast
        or ip.is_reserved
        or ip.is_unspecified
    )


async def _assert_safe(url: str) -> None:
    parsed = urlparse(url)
    if parsed.scheme not in ("http", "https") or not parsed.hostname:
        raise ValueError("unsupported url")
    port = parsed.port or (443 if parsed.scheme == "https" else 80)
    loop = asyncio.get_running_loop()
    infos = await loop.getaddrinfo(parsed.hostname, port, type=socket.SOCK_STREAM)
    if not infos or not all(_is_public(i[4][0]) for i in infos):
        raise ValueError("url resolves to a non-public address")


async def _fetch_html(url: str) -> tuple[str, str]:
    """Fetch the page by hand-following redirects so each hop is validated."""
    async with httpx.AsyncClient(
        timeout=TIMEOUT, headers=HEADERS, follow_redirects=False
    ) as client:
        for _ in range(MAX_REDIRECTS + 1):
            await _assert_safe(url)
            async with client.stream("GET", url) as resp:
                if resp.is_redirect and "location" in resp.headers:
                    url = urljoin(url, resp.headers["location"])
                    continue
                resp.raise_for_status()
                if "html" not in resp.headers.get("content-type", "").lower():
                    return url, ""
                body = b""
                async for chunk in resp.aiter_bytes():
                    body += chunk
                    if len(body) >= MAX_BYTES:
                        break
                return url, body.decode(resp.encoding or "utf-8", errors="replace")
    raise ValueError("too many redirects")


def _remember(url: str, image: str | None) -> None:
    if len(_cache) >= CACHE_MAX:
        _cache.pop(next(iter(_cache)))  # drop the oldest entry
    ttl = HIT_TTL if image else MISS_TTL
    _cache[url] = (time.monotonic() + ttl, image)


async def get_project_image(url: str) -> str | None:
    """Return the page's preview image URL, or None if it has none."""
    url = url.strip()
    cached = _cache.get(url)
    if cached and cached[0] > time.monotonic():
        return cached[1]

    try:
        final_url, html = await _fetch_html(url)
        image = extract_image(html, final_url) if html else None
    except Exception:
        image = None

    _remember(url, image)
    return image
