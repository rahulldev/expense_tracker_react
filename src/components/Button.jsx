export default function Button({ text, className, onclick, type = "button" }) {
  return (
    <button type={type} className={`btn ${className}`} onClick={onclick}>
      {text}
    </button>
  );
}
