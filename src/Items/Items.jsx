import React from "react";
import { MdCancel } from "react-icons/md";
import { toast } from "react-toastify";

const Items = ({ items, handleRemoveBookItems }) => {
  const { image, title, bidsCount, currentBidPrice, id } = items;

  // Function to handle removal with toast
  const handleRemoveClick = () => {
    handleRemoveBookItems(id); // remove from favorites
    toast.error(`${title} removed from favorites!`, { 
      position: "top-right", 
      autoClose: 3000,
      hideProgressBar: false,
      pauseOnHover: true,
      draggable: true,
      theme: "light"
    });
  };

  return (
    <div className="flex items-start justify-between last:border-b-0 border-b border-gray-100 gap-5 py-5">
      <img className="w-24 h-24 object-cover" src={image} alt={title} />
      
      <div>
        <h1 className="text-xl font-semibold">{title}</h1>
        <div className="flex gap-10">
          <h1>${currentBidPrice}</h1>
          <h1>{bidsCount} bids</h1>
        </div>
      </div>

      <div>
        <button
          className="cursor-pointer text-gray-600 hover:text-red-500 transition"
          onClick={handleRemoveClick}
        >
          <MdCancel size={25} />
        </button>
      </div>
    </div>
  );
};

export default Items;
