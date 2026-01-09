import React, { useState, useEffect } from "react";
import { CiHeart } from "react-icons/ci";
import { toast } from "react-toastify";

const Product = ({ product, handleBookItems, favorites }) => {
  const { title, currentBidPrice, timeLeft, image, id } = product;
  const [isFavorited, setIsFavorited] = useState(false);

  // Update isFavorited if favorites change
  useEffect(() => {
    const alreadyFavorite = favorites.some((item) => item.id === id);
    setIsFavorited(alreadyFavorite);
  }, [favorites, id]);

  const handleClick = () => {
    if (!isFavorited) {
      handleBookItems(product);
      toast.success(`${title} added to favorites!`);
      setIsFavorited(true);
    }
  };

  return (
    <div className="grid grid-cols-5  py-4 last:border-b-0 border-b border-gray-100 text-center">
      {/* Image & title */}
      <div className="flex items-center gap-10  col-span-2 self-start">
        <img className="w-24 h-24 object-cover" src={image} alt={title} />
        <h1 className="font-medium">{title}</h1>
      </div>

      {/* Current bid */}
      <div className="col-span-1 text-center">
        <h1 className="font-semibold">${currentBidPrice}</h1>
      </div>

      {/* Time left */}
      <div className="col-span-1 text-center text-gray-500">
        <h1>{timeLeft}</h1>
      </div>

      {/* Heart button */}
      <div className="col-span-1 text-center">
        <button
          onClick={handleClick}
          disabled={isFavorited}
          className={`p-2 transition rounded-full flex items-center justify-center ${
            isFavorited
              ? "bg-red-500 cursor-not-allowed" // red background + disabled cursor
              : "bg-gray-100 hover:bg-gray-200 cursor-pointer" // default background + hover
          }`}
        >
          <CiHeart
            size={28}
            className={`${isFavorited ? "text-white" : "text-gray-600"}`}
          />
        </button>
      </div>
    </div>
  );
};

export default Product;
