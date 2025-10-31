import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Copyright */}
        <h2 className="text-sm text-center md:text-left">
          © {new Date().getFullYear()} <span className="font-semibold text-white">TaskFlow</span>. All rights reserved.
        </h2>

        {/* Footer Links */}
        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:text-white transition">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition">
            Terms of Service
          </a>
          <a href="#" className="hover:text-white transition">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
