import { useState } from "react";
import { menuItems } from "../data/menu";

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Non-Veg Biryani",
    "Mutton Biryani",
    "Veg Biryani",
    "Rice Items",
    "Veg Starters",
    "Paneer",
    "Non-Veg Starters",
    "Fish",
    "Prawn",
    "Non-Veg Curries",
    "Tandoori & Kebab",
    "Breads",
    "Desserts",
    "Mocktails",
    "Beverages",
  ];

  const filteredMenu =
    selectedCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  const orderFood = (foodName, price) => {
    const phone = "919398518253";
    const message = `Hi, I want to order:\nDish: ${foodName}\nPrice: ₹${price}`;
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="page section menuSection">
      <div className="sectionHeader">
        <p className="tag">Signature Menu</p>
        <h2>Explore Our Menu</h2>
        <p className="sectionText">
          Choose from authentic biryanis, starters, rice items, and local
          favourites.
        </p>
      </div>

      <div className="categoryTabs">
        {categories.map((category) => (
          <button
            key={category}
            className={selectedCategory === category ? "activeTab" : ""}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="menuGrid">
        {filteredMenu.map((item) => (
          <div key={item.id} className="menuCard premiumMenuCard">
            <div className="menuTop">
              <p className="menuCategory">{item.category}</p>
              <span className="foodType">{item.type}</span>
            </div>
            <h3>{item.name}</h3>
            <p className="menuDesc">
              {item.spice} flavour • Freshly prepared • Traditional taste
            </p>
            <div className="menuBottom">
              <span>₹{item.price}</span>
              <button onClick={() => orderFood(item.name, item.price)}>
                Order Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
