import { Link } from "react-router-dom";

/**
 * Reusable button / link component.
 * - variant: "primary" | "secondary" | "outline" | "ghost"
 * - size: "sm" | "md" | "lg"
 * - to: if provided, renders as React Router Link
 * - href: if provided (and no `to`), renders as <a>
 */
function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  href,
  className = "",
  type = "button",
  disabled = false,
  onClick,
  ...rest
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/20",
    secondary:
      "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700",
    outline:
      "bg-transparent border border-indigo-500/60 text-indigo-400 hover:bg-indigo-500/10",
    ghost: "bg-transparent text-slate-300 hover:text-white hover:bg-slate-800/60",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const classes = `${base} ${variants[variant] || variants.primary} ${
    sizes[size] || sizes.md
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;
