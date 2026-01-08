import React from "react";

const Navbar = () => {
  return (
    <div className="bg-base-100 shadow-sm">
      <div className="navbar max-w-7xl mx-auto px-4">
        {/* Left: Logo + Mobile Menu */}
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <label tabIndex={0} className="btn btn-ghost">
              ☰
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
            >
              <li>
                <a>Home</a>
              </li>
              <li>
                <a>Auctions</a>
              </li>
              <li>
                <a>Categories</a>
              </li>
              <li>
                <a>How it Works</a>
              </li>
            </ul>
          </div>

          <a className="text-2xl font-bold text-[#003EA4]">
            Auction <span className="text-[#FFD337]">Garrey</span>
          </a>
        </div>

        {/* Center: Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-8 font-medium text-lg">
            <li>
              <a className="hover:text-primary bg-transparent hover:bg-transparent focus:bg-transparent active:bg-transparent">
                Home
              </a>
            </li>
            <li>
              <a className="hover:text-primary bg-transparent hover:bg-transparent focus:bg-transparent active:bg-transparent">
                Auctions
              </a>
            </li>
            <li>
              <a className="hover:text-primary bg-transparent hover:bg-transparent focus:bg-transparent active:bg-transparent">
                Categories
              </a>
            </li>
            <li>
              <a className="hover:text-primary bg-transparent hover:bg-transparent focus:bg-transparent active:bg-transparent">
                How it Works
              </a>
            </li>
          </ul>
        </div>

        {/* Right: Cart + Profile */}
        <div className="navbar-end gap-3">
          {/* Cart */}
          <div className="dropdown dropdown-end">
            <button className="btn btn-ghost btn-circle">
              <div className="indicator">
                🛒
                <span className="badge badge-sm indicator-item">8</span>
              </div>
            </button>
            <div className="card card-compact dropdown-content mt-3 w-56 bg-base-100 shadow">
              <div className="card-body">
                <span className="font-bold text-lg">8 Items</span>
                <span className="text-info">Subtotal: $999</span>
                <button className="btn btn-primary btn-block">View Cart</button>
              </div>
            </div>
          </div>

          {/* Profile */}
          <div className="dropdown dropdown-end">
            <button className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img
                  alt="User avatar"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                />
              </div>
            </button>
            <ul className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
              <li>
                <a>Profile</a>
              </li>
              <li>
                <a>Settings</a>
              </li>
              <li>
                <a className="text-error">Logout</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
