// src/components/common/Card.jsx

const Card = ({
  children,
  title,
  subtitle,
  icon,
  className = "",
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        bg-white rounded-2xl shadow-md p-6
        ${onClick ? "cursor-pointer hover:shadow-lg transition duration-200" : ""}
        ${className}
      `}
    >
      {/* Card Header */}
      {(title || icon) && (
        <div className="flex items-center gap-3 mb-4">
          {icon && (
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl
                            flex items-center justify-center text-xl">
              {icon}
            </div>
          )}
          <div>
            {title && (
              <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
            )}
            {subtitle && (
              <p className="text-sm text-gray-500">{subtitle}</p>
            )}
          </div>
        </div>
      )}

      {/* Card Body */}
      <div>{children}</div>
    </div>
  );
};

export default Card;