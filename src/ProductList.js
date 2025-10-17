import React, { useState } from "react";

const ProductList = () => {
  const products = [
    { name: "Notebook", price: 5, category: "Stationery" },
    { name: "Pen", price: 2, category: "Stationery" },
    { name: "Laptop Bag", price: 40, category: "Bags" },
    { name: "Backpack", price: 60, category: "Bags" },
    { name: "Headphones", price: 80, category: "Electronics" },
    { name: "Mouse", price: 25, category: "Electronics" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🛍 Product List</h2>

      <div style={{ marginBottom: "15px" }}>
        <button onClick={() => handleCategoryChange("All")}>All</button>
        <button onClick={() => handleCategoryChange("Stationery")}>Stationery</button>
        <button onClick={() => handleCategoryChange("Bags")}>Bags</button>
        <button onClick={() => handleCategoryChange("Electronics")}>Electronics</button>
      </div>

      <ul>
        {filteredProducts.map((product, index) => (
          <li key={index}>
            <strong>{product.name}</strong> — ${product.price} ({product.category})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
