// ui/button.jsx
export function Button({ onClick, children, variant = "default", disabled = false }) {
  const base = "px-4 py-2 rounded-xl font-semibold flex items-center gap-2";
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    ghost: "bg-transparent text-blue-600 hover:bg-blue-100 border border-blue-600",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      {children}
    </button>
  );
}
