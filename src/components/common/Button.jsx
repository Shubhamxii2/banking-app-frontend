// src/components/common/Button.jsx

const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  fullWidth = false,
}) => {

  const base = "rounded-xl font-semibold transition duration-200 flex items-center justify-center gap-2";

  const variants = {
    primary:  "bg-blue-600 text-white hover:bg-blue-700",
    danger:   "bg-red-500 text-white hover:bg-red-600",
    success:  "bg-green-500 text-white hover:bg-green-600",
    outline:  "border-2 border-blue-600 text-blue-600 hover:bg-blue-50",
    ghost:    "text-gray-600 hover:bg-gray-100",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-7 py-3 text-lg",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${base}
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${disabled || loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
      `}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
};

export default Button;