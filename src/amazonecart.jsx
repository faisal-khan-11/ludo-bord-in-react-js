import React, { useState } from "react";

function AmazonCard() {
  // Sample products (Amazon-like cards)
  const products = [
    { id: 1, name: "Wireless Headphones", price: "$99.99" },
    { id: 2, name: "Smart Watch", price: "$199.99" },
    { id: 3, name: "Bluetooth Speaker", price: "$49.99" },
    { id: 4, name: "4K Monitor", price: "$299.99" },
  ];

  // State for managing the cart
  const [cart, setCart] = useState([]);

  // Function to add item to the cart
  const addToCart = (product) => {
    setCart([...cart, product]);  // Add the selected product to the cart
  };

  return (
    <div>
      <h2>Amazon-like Shopping Cards</h2>
      <div className="product-container" style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map((product) => (
          <div
            key={product.id}
            className="product-card"
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              margin: "10px",
              width: "200px",
              textAlign: "center",
              borderRadius: "8px",
            }}
          >
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <button
              onClick={() => addToCart(product)}
              style={{
                padding: "10px 15px",
                backgroundColor: "#ff9900",
                border: "none",
                borderRadius: "5px",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Buy
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>Your Cart</h3>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - {item.price}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default AmazonCard;
