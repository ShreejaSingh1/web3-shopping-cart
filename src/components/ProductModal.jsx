import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

const ProductModal = ({ searchTerm }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full bg-gray-50 py-10">
      {/* 🏪 Header Section */}
      <div className="text-center mb-10">
        <h2 className="text-5xl font-extrabold text-gray-900 mb-3 tracking-tight">
          Store
        </h2>
        <p className="text-xl text-gray-600">
          Buy with Web3 Wallet
        </p>
      </div>

      {/* 🛒 Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full gap-0">
          {filteredProducts.map((product) => (
            <div key={product.id} className="w-full">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-10">
          No products found matching your search.
        </p>
      )}
    </div>
  );
};

export default ProductModal;
