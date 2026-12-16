from pathlib import Path

DOCS_DIR = Path(__file__).resolve().parent.parent / "docs"
PORTFOLIO_NAME = "daniel_portfolio"


def read_file() -> dict[str, str]:
    """Load the portfolio markdown file from disk."""
    file_path = DOCS_DIR / f"{PORTFOLIO_NAME}.md"
    return {
        "file_name": PORTFOLIO_NAME,
        "data": file_path.read_text(encoding="utf-8"),
    }
