import { useState } from "react";
import "./App.css";
import Banner from "./components/Banner/Banner";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";
import Products from "./components/Products/Products";
import { CiHeart } from "react-icons/ci";
import Items from "./Items/Items";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function App() {
  // State to keep track of favorite items
  const [favorites, setFavorites] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  // Add a product to favorites
  const handleAddFavorite = (product) => {
    // Prevent duplicate favorites
    if (favorites.find((item) => item.id === product.id)) return;

    setFavorites((prev) => [...prev, product]);
    setTotalPrice((prev) => prev + product.currentBidPrice);
  };

  // Remove a product from favorites
  const handleRemoveFavorite = (id) => {
    const itemToRemove = favorites.find((item) => item.id === id);
    if (!itemToRemove) return;

    // Remove item from favorites
    const remainingFavorites = favorites.filter((item) => item.id !== id);
    setFavorites(remainingFavorites);

    // Update total bid price
    setTotalPrice((prev) => prev - itemToRemove.currentBidPrice);
  };

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Banner */}
      <Banner />

      {/* Main Section */}
      <div className="px-5 bg-[#C8D4E9] py-20">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#0E2954] text-2xl font-semibold">
            Active Auctions
          </h1>
          <p className="text-gray-400">
            Discover and bid on extraordinary items
          </p>
          <br />

          {/* ToastContainer must be here once in the app */}
          <ToastContainer
            position="top-right"
            autoClose={3000} // 3 seconds
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />

          {/* Flex Container: Products + Favorites */}
          <div className="flex items-start gap-5">
            {/* Left: Products */}
            <div className="w-[70%] bg-white rounded-2xl p-5">
              <Products
                handleBookItems={handleAddFavorite}
                favorites={favorites}
              />
            </div>

            {/* Right: Favorites */}
            <div className="w-[30%] bg-white rounded-2xl p-4">
              {/* Favorites Header */}
              <div className="flex justify-center items-center gap-2 border-b border-gray-100 py-5">
                <CiHeart className="text-[#0E2954]" size={25} />
                <p className="text-[#0E2954] text-2xl font-bold">
                  Favorite Items
                </p>
              </div>

              {/* Empty State */}
              {favorites.length === 0 && <DefaultFav />}

              {/* Favorite Items List */}
              {favorites.map((item) => (
                <Items
                  key={item.id}
                  items={item}
                  handleRemoveBookItems={handleRemoveFavorite}
                />
              ))}

              {/* Total Bids */}
              <div className="flex text-xl font-bold justify-between p-5">
                <h1>Total Bids Amount</h1>
                <h1>${totalPrice}</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}

// Default Empty Favorites Component
const DefaultFav = () => {
  return (
    <div className="flex items-center justify-center border-b border-gray-100">
      <div className="my-10 flex flex-col items-center text-center">
        <p className="text-xl font-bold">No favorites yet</p>
        <p className="w-2/3 text-gray-400">
          Click the heart icon on any item to add it to your favorites
        </p>
      </div>
    </div>
  );
};

export default App;
