import React, { useState } from "react";
import Navbar from "./components/Navbar";
import ProductModal from "./components/ProductModal";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <ProductModal searchTerm={searchTerm} />
    </div>
  );
};

export default App;
