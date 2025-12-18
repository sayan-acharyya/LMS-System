import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="px-6 md:px-16 lg:px-24 xl:px-32 w-full bg-gray-50 border-t border-gray-200  ">
      {/* Main Footer Section */}
      <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10">
        {/* Brand Section */}
        <div className="max-w-96">
          <Link to="/home" className="flex items-center hover:text-blue-600 transition">
            <GraduationCap className="h-8 w-8 mr-3 text-blue-600" />
            <span className="font-extrabold md:text-xl text-lg tracking-wide">
              LMS LEARN
            </span>
          </Link>
          <p className="mt-4 text-sm text-gray-500 leading-relaxed">
            LMS Learn is your smart Learning Management System. Organize courses, 
            track progress, and learn seamlessly anytime, anywhere.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-5">
            <a
              href="#"
              className="p-2 rounded-full bg-blue-50 hover:bg-blue-100 transition"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.167 2.5a9.1 9.1 0 0 1-2.617 1.275 3.733 3.733 0 0 0-6.55 2.5v.833a8.88 8.88 0 0 1-7.5-3.775s-3.333 7.5 4.167 10.833a9.7 9.7 0 0 1-5.834 1.667C8.333 20 17.5 15.833 17.5 6.25q0-.35-.067-.692A6.43 6.43 0 0 0 19.167 2.5"
                  stroke="#2563EB"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-blue-50 hover:bg-blue-100 transition"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.5 15.833c-4.167 1.25-4.167-2.084-5.833-2.5m11.666 5v-3.225a2.8 2.8 0 0 0-.783-2.175c2.616-.292 5.366-1.283 5.366-5.833a4.53 4.53 0 0 0-1.25-3.125 4.22 4.22 0 0 0-.075-3.142s-.983-.292-3.258 1.233a11.15 11.15 0 0 0-5.833 0C5.225.541 4.242.833 4.242.833a4.22 4.22 0 0 0-.075 3.142 4.53 4.53 0 0 0-1.25 3.15c0 4.516 2.75 5.508 5.366 5.833a2.8 2.8 0 0 0-.783 2.15v3.225"
                  stroke="#2563EB"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-blue-50 hover:bg-blue-100 transition"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.333 6.667a5 5 0 0 1 5 5V17.5H15v-5.833a1.667 1.667 0 0 0-3.334 0V17.5H8.333v-5.833a5 5 0 0 1 5-5M5 7.5H1.667v10H5zM3.333 5a1.667 1.667 0 1 0 0-3.333 1.667 1.667 0 0 0 0 3.333"
                  stroke="#2563EB"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Links Section */}
        <div className="w-full md:w-1/2 flex flex-wrap md:flex-nowrap justify-between">
          <div>
            <h2 className="font-semibold text-gray-900 mb-5">RESOURCES</h2>
            <ul className="text-sm text-gray-500 space-y-2 list-none">
              <li><a href="#" className="hover:text-blue-600 transition">Documentation</a></li>
              <li><a href="#" className="hover:text-blue-600 transition">Tutorials</a></li>
              <li><a href="#" className="hover:text-blue-600 transition">Blog</a></li>
              <li><a href="#" className="hover:text-blue-600 transition">Community</a></li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-gray-900 mb-5">COMPANY</h2>
            <ul className="text-sm text-gray-500 space-y-2 list-none">
              <li><a href="#" className="hover:text-blue-600 transition">About</a></li>
              <li><a href="#" className="hover:text-blue-600 transition">Careers</a></li>
              <li><a href="#" className="hover:text-blue-600 transition">Privacy</a></li>
              <li><a href="#" className="hover:text-blue-600 transition">Terms</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <p className="py-4 text-center text-xs md:text-sm text-gray-500 border-t border-gray-200">
        © {new Date().getFullYear()} LMS Learn. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
