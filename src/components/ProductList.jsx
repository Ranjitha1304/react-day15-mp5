import React, { useState } from "react";

const productsData = [
  { id: 1, name: "Laptop", price: 22750, category: "Electronics" },
  { id: 2, name: "Headphones", price: 5120, category: "Electronics" },
  { id: 3, name: "Shoes", price: 790, category: "Fashion" },
  { id: 4, name: "Watch", price: 1200, category: "Fashion" },
  { id: 5, name: "Book", price: 525, category: "Books" },
  { id: 6, name: "Backpack", price: 950, category: "Accessories" },
];

const ProductList = () => {
  const [products] = useState(productsData);
  const [cart, setCart] = useState([]);
  const [filterCategory, setFilterCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");

  // Add product to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item, index) => index !== id));
  };

  // Filter logic
  const filteredProducts = products.filter((p) => {
    return (
      (filterCategory === "All" || p.category === filterCategory) &&
      (maxPrice === "" || p.price <= Number(maxPrice))
    );
  });

  // Calculate total
  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="ecommerce-container">
      <h2>Ecommerce Product List</h2>

      {/* Filters */}
      <div className="filters">
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Books">Books</option>
          <option value="Accessories">Accessories</option>
        </select>

        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      {/* Product List */}
      <div className="product-list">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <h4>{product.name}</h4>
            <p>Rs.{product.price}</p>
            <p className="category">{product.category}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      {/* Cart Section */}
      <div className="cart">
        <h3>🛒 Cart</h3>
        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          <>
            <ul>
              {cart.map((item, index) => (
                <li key={index}>
                  {item.name} - Rs.{item.price}{" "}
                  <button className="remove" onClick={() => removeFromCart(index)}>Remove</button>
                </li>
              ))}
            </ul>
            <h4>Total: Rs.{totalPrice}</h4>
          </>
        )}
      </div>
    </div>
  );
};

export default ProductList;
