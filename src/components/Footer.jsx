const Footer = () => {
  return (
    <footer className="border-t border-gray-800 bg-gray-950 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <a href="#home" className="text-2xl font-bold text-white tracking-tighter mb-6">
          Shiva_Biradar
        </a>
        <p className="text-gray-500 text-sm text-center">
          &copy; {new Date().getFullYear()} Shivalingappa M Biradar. All rights reserved.
        </p>
        <p className="text-gray-600 text-xs mt-2 text-center">
          Built with React, Vite, and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
