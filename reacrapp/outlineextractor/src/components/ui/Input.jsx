// ui/input.jsx
export function Input({ type = "text", onChange, ...props }) {
  return (
    <input
      type={type}
      onChange={onChange}
      className="border border-gray-300 rounded-xl p-2 w-full"
      {...props}
    />
  );
}
