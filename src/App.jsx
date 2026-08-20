import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    category: "ELECTRONICS",
    name: "Apple Tech Bundle",
    price: 3499.0,
    reviews: 94,
    image: "/apple.jpg",
  },
  {
    id: 2,
    category: "CLOTHING",
    name: "Minimal Black Dress",
    price: 89.95,
    reviews: 187,
    image: "/dress.jpg",
    badge: "Trending",
  },
  {
    id: 3,
    category: "ELECTRONICS",
    name: "Pro Wireless Headphones",
    price: 129.99,
    reviews: 342,
    image: "/headphones.jpg",
  },
  {
    id: 4,
    category: "ELECTRONICS",
    name: "MacBook Pro 14”",
    price: 1999.0,
    reviews: 218,
    image: "/macbook.jpg",
    badge: "New",
  },
];

function App() {
  const [category, setCategory] = useState("All");
  const [dark, setDark] = useState(false);
  const [cart, setCart] = useState([]);

  const filteredProducts =
    category === "All"
      ? products
      : products.filter(
          (item) =>
            item.category.toLowerCase() === category.toLowerCase()
        );

  function addToCart(product) {
    setCart([...cart, product]);
  }

  return (
    <div className={dark ? "app dark" : "app"}>

      {/* HEADER */}
      <header className="header">

        <div className="logo">
          <span>DS</span>
        </div>

        <nav>
          <button onClick={() => setCategory("All")}>
            All
          </button>

          <button onClick={() => setCategory("Electronics")}>
            Electronics
          </button>

          <button onClick={() => setCategory("Clothing")}>
            Clothing
          </button>

          <button onClick={() => setCategory("Jewelry")}>
            Jewelry
          </button>
        </nav>

        <div className="header-icons">

          <button
            className="theme"
            onClick={() => setDark(!dark)}
          >
            {dark ? "☀️" : "🌙"}
          </button>

          <button className="cart">
            🛍️
            {cart.length > 0 && (
              <span>{cart.length}</span>
            )}
          </button>

        </div>
      </header>

      {/* PRODUCTS */}
      <main className="container">

        {filteredProducts.map((product) => (

          <div className="product-card" key={product.id}>

            <div className="product-image">

              {product.badge && (
                <div className="badge">
                  {product.badge}
                </div>
              )}

              <img
                src={product.image}
                alt={product.name}
              />

            </div>

            <div className="product-info">

              <p className="category">
                {product.category}
              </p>

              <h2>{product.name}</h2>

              <div className="rating">
                <span>★ ★ ★ ★ ★</span>
                <small>({product.reviews})</small>
              </div>

              <h3>
                $
                {product.price.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </h3>

              <button
                className="add-cart"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>

            </div>

          </div>

        ))}

      </main>

    </div>
  );
}

export default App;