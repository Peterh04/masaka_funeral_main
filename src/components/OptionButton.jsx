import { formatUGX } from "../utils/format.js";
import "../styles/OptionButton.css";

// A selectable choice. variant: 'row' (wide, with description) | 'tile' (compact grid item)
export default function OptionButton({
  title,
  text,
  price,
  selected,
  onClick,
  variant = "row",
}) {
  return (
    <button
      type="button"
      className={`option option--${variant}${selected ? " is-selected" : ""}`}
      aria-pressed={selected}
      onClick={onClick}
    >
      <span className="option__main">
        <strong className="option__title">{title}</strong>
        {text && <span className="option__text">{text}</span>}
      </span>
      <span className="option__price">UGX {formatUGX(price)}</span>
    </button>
  );
}
