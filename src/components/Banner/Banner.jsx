import React from "react";

const Banner = () => {
  return (
    <div
      className="w-full h-96 bg-cover bg-center"
      style={{
        backgroundImage: "url('/Banner-min.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="w-full h-full  bg-opacity-50">
        <div className="max-w-7xl mx-auto h-full flex items-center px-4 md:px-8">
          <div>
            <h2 className="text-2xl md:text-4xl text-white font-semibold mb-3">
              Bid on Unique Items from <br /> Around the World
            </h2>

            <p className="text-gray-300 text-base md:text-lg mb-5 max-w-xl">
              Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions.
            </p>

            <button className="btn bg-white text-black rounded-2xl px-6 hover:bg-gray-200">
              Explore Auctions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
