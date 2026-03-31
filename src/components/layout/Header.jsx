// src/components/layout/Header.jsx

const Header = ({
  title,
  subtitle,
  icon,
  actions,        // optional buttons on the right side
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center
                    justify-between gap-4 mb-6">

      {/* Left — Title Block */}
      <div className="flex items-center gap-3">
        {icon && (
          <div className="w-11 h-11 bg-blue-100 text-blue-600 text-2xl
                          rounded-xl flex items-center justify-center shadow-sm">
            {icon}
          </div>
        )}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
          {subtitle && (
            <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>

      {/* Right — Action Buttons (optional) */}
      {actions && (
        <div className="flex gap-3">
          {actions}
        </div>
      )}

    </div>
  );
};

export default Header;