import "../styles/PhotoFrame.css";

// shape: '' | 'arch' (round top-left) | 'arch-right' (round top-right)
export default function PhotoFrame({
  src,
  alt = "",
  label = "Photo",
  ratio = "4 / 3",
  shape = "",
  className = "",
}) {
  return (
    <div
      className={`photo${shape ? ` photo--${shape}` : ""} ${className}`.trim()}
      style={{ aspectRatio: ratio }}
    >
      {src ? (
        <img src={src} alt={alt} loading="lazy" />
      ) : (
        <span className="photo__label">{label}</span>
      )}
    </div>
  );
}
