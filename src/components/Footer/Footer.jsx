import React from "react";

const Footer = () => {
  return (
    <footer className="bg-base-200">
      <div className="footer footer-center footer-horizontal max-w-7xl mx-auto p-10 text-base-content">
        {/* Brand */}
        <div>
          <div>
            <a className="text-xl font-bold text-[#003EA4]">
              Auction<span className="text-[#FFD337]">Garrey</span>
            </a>

            <div className="flex gap-5 font-medium mt-2">
              <span>Bid</span>
              <span>Win</span>
              <span>Own</span>
            </div>
          </div>

          {/* Navigation */}
          <nav>
            <ul className="menu menu-horizontal gap-6 bg-transparent">
              {["Home", "Auctions", "Categories", "How it Works"].map(
                (item) => (
                  <li key={item}>
                    <a className="hover:text-primary bg-transparent hover:bg-transparent active:bg-transparent">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Auction Garrey. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
