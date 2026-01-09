import React, { useEffect, useState } from "react";
import Product from "../Product/Product";

const Products = ({ handleBookItems,favorites }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("product.json")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div>
      <div className="grid grid-cols-5 text-center border-b-2 border-gray-100 py-5">
        <div className="col-span-2">
          <p>Items</p>
        </div>
        <div className="col-span-1">
          <p>Current Bid</p>
        </div>
        <div className="col-span-1">
          <p>Time Left</p>
        </div>
        <div className="col-span-1">
          <p>Bid Now</p>
        </div>
      </div>

      {products.map((product) => (
        <Product
          key={product.id}
          product={product}
          handleBookItems={handleBookItems}
          favorites={favorites} // pass here
        />
      ))}
    </div>
  );
};

const Loading = () => {
  return <h1 className="text-center text-xl py-10">Products are Loading...</h1>;
};

export default Products;
