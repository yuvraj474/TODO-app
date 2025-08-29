import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-[#1e293b] text-white py-4 mt-10 shadow text-center sticky bottom-0 left-0">
      <span className="text-sm">
        © {new Date().getFullYear()} Todo App. Made with ❤️ by Rohit_Rajput.
      </span>
    </footer>
  );
};

export default Footer;