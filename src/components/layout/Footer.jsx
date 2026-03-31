// src/components/layout/Footer.jsx

const Footer = () => {
  return (
    <footer className="bg-blue-700 text-white mt-auto">
      <div className="max-w-full px-6 py-5 flex flex-col sm:flex-row
                      justify-between items-center gap-3">

        {/* Left — Branding */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-white text-blue-700 font-bold text-sm
                          rounded-lg flex items-center justify-center">
            S
          </div>
          <span className="font-semibold text-sm">Shu Bank</span>
        </div>

        {/* Center — Credit */}
        <p className="text-blue-200 text-sm">
          Made with ❤️ by{" "}
          <span className="text-white font-semibold">Shu Baby & Molly</span>
        </p>

        {/* Right — Links */}
        <div className="flex gap-4 text-blue-200 text-sm">
          <button className="hover:text-white transition">Privacy</button>
          <button className="hover:text-white transition">Terms</button>
          <button className="hover:text-white transition">Support</button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;