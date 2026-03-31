// src/components/common/LoadingSpinner.jsx

const LoadingSpinner = ({
  size = "md",
  color = "blue",
  fullPage = false,
  message = ""
}) => {

  const sizes = {
    sm: "w-6 h-6 border-2",
    md: "w-10 h-10 border-4",
    lg: "w-16 h-16 border-4",
  };

  const colors = {
    blue:  "border-blue-600 border-t-transparent",
    green: "border-green-500 border-t-transparent",
    white: "border-white border-t-transparent",
    gray:  "border-gray-400 border-t-transparent",
  };

  const spinner = (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`
        ${sizes[size]}
        ${colors[color]}
        rounded-full animate-spin
      `} />
      {message && (
        <p className="text-gray-500 text-sm">{message}</p>
      )}
    </div>
  );

  // fullPage = centers it on entire screen
  if (fullPage) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-80 z-50
                      flex items-center justify-center">
        {spinner}
      </div>
    );
  }

  return spinner;
};

export default LoadingSpinner;