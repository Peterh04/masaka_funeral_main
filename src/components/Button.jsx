import { Link } from "react-router-dom";
import "../styles/Button.css";

// variant: accent (orange) | dark (green) | outline | ghost (for dark backgrounds)
export default function Button({
  to,
  href,
  variant = "accent",
  arrow = false,
  className = "",
  children,
  ...rest
}) {
  const cls = `btn btn--${variant} ${className}`.trim();
  const content = (
    <>
      {children}
      {arrow && (
        <span className="btn__arrow" aria-hidden="true">
          &rarr;
        </span>
      )}
    </>
  );
  if (to)
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    );
  return (
    <button className={cls} {...rest}>
      {content}
    </button>
  );
}
