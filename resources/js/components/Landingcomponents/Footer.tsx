import React from "react";
import { Link } from "@inertiajs/react";
import { FaLinkedin, FaFacebook, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#f9f9f7] border-t mt-10 w-full">
      {/* Main Footer Section */}
      <div className="w-full px-10 py-12 grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Col 1: Logo */}
        <div className="flex items-start">
          <img
            src="/Logo/ptcDL LOGO 14.02.23-2.png"
            alt="BIDA Logo"
            className="w-20 h-20"
          />
        </div>

        {/* Col 2: Name + Social + Address */}
        <div>
          <h2 className="text-2xl font-bold mb-4 leading-snug">
           Police Trust
          </h2>

          {/* Social Links */}
          <div className="flex space-x-3 mb-4">
            <a href="#" className="text-black text-2xl">
              <FaLinkedin />
            </a>
            <a href="#" className="text-black text-2xl">
              <FaFacebook />
            </a>
            <a href="#" className="text-black text-2xl">
              <FaXTwitter />
            </a>
            <a href="#" className="text-black text-2xl">
              <FaYoutube />
            </a>
          </div>

          {/* Address */}
          <p className="text-base text-gray-800 leading-relaxed">
            Chief Adviser&apos;s Office <br />
            Biniyog Bhaban, E-6/B, Agargaon, <br />
            Sher-e-Bangla Nagar, Dhaka-1207 <br />
            +880-2-44826795-99 | info@bida.gov.bd
          </p>
        </div>

        {/* Col 3: Important Links */}
        <div>
          <h3 className="font-bold mb-3 text-lg">IMPORTANT LINKS</h3>
          <ul className="space-y-2 text-gray-800 text-base">
            <li><Link href="#">Chief Adviser&apos;s Office</Link></li>
            <li><Link href="#">Ministry of Finance</Link></li>
            <li><Link href="#">National Trade Portal</Link></li>
            <li><Link href="#">Doing Business</Link></li>
            <li><Link href="#">Setting Up in Bangladesh</Link></li>
          </ul>
        </div>

        {/* Col 4: Other Links */}
        <div>
          <ul className="space-y-2 text-gray-800 text-base">
            <li><Link href="#">Bangladesh Bank</Link></li>
            <li><Link href="#">National Board of Revenue</Link></li>
            <li><Link href="#">BEZA</Link></li>
            <li><Link href="#">BEPZA</Link></li>
            <li><Link href="#">BHTPA</Link></li>
            <li><Link href="#">Privacy Policy of Shuveccha</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#a8001c] text-white text-center py-3 text-sm w-full">
        Copyright © 2025 Bangladesh Investment Development Authority.
        All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
