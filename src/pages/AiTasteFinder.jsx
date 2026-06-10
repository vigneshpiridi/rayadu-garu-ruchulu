import { useState } from "react";
import { menuItems } from "../data/menu";

function AiTasteFinder() {
  const [budget, setBudget] = useState("");
  const [type, setType] = useState("");
  const [spice, setSpice] = useState("");
  const [mood, setMood] = useState("");
  const [avoid, setAvoid] = useState("");
  const [results, setResults] = useState([]);

  const findFood = () => {
    let exactMatches = [...menuItems];

    if (type !== "") {
      exactMatches = exactMatches.filter((item) => item.type === type);
    }

    if (spice !== "") {
      exactMatches = exactMatches.filter((item) => item.spice === spice);
    }

    if (budget !== "") {
      exactMatches = exactMatches.filter((item) => item.price <= Number(budget));
    }

    if (avoid === "Don't want Rice Items") {
      exactMatches = exactMatches.filter(
        (item) => !item.category.toLowerCase().includes("rice")
      );
    }

    if (avoid === "Don't want Biryani") {
      exactMatches = exactMatches.filter(
        (item) => !item.category.toLowerCase().includes("biryani")
      );
    }

    if (avoid === "Want Starters Only") {
      exactMatches = exactMatches.filter((item) =>
        item.category.toLowerCase().includes("starter")
      );
    }

    let finalResults = [...exactMatches];

    if (finalResults.length < 3) {
      let alternatives = menuItems.filter((item) => {
        const sameType = type ? item.type === type : true;
        const nearBudget = budget ? item.price <= Number(budget) + 60 : true;
        const notSameAsExact = !exactMatches.some((dish) => dish.id === item.id);

        if (avoid === "Don't want Rice Items") {
          return sameType && nearBudget && notSameAsExact && !item.category.toLowerCase().includes("rice");
        }

        if (avoid === "Don't want Biryani") {
          return sameType && nearBudget && notSameAsExact && !item.category.toLowerCase().includes("biryani");
        }

        if (avoid === "Want Starters Only") {
          return sameType && nearBudget && notSameAsExact && item.category.toLowerCase().includes("starter");
        }

        return sameType && nearBudget && notSameAsExact;
      });

      finalResults = [...finalResults, ...alternatives].slice(0, 3);
    }

    setResults(finalResults.sort((a, b) => a.price - b.price).slice(0, 3));
  };

  const orderFood = (foodName, price) => {
    const phone = "919398518253";
    const message = `Hi, I want to order:\nDish: ${foodName}\nPrice: ₹${price}`;
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="page aiPage">
      <section className="aiHeroPage">
        <p className="tag">AI Taste Finder</p>
        <h1>Find Your Perfect Dish</h1>
        <p>
          Select your budget, food type, spice level, and mood. The smart food
          finder will suggest multiple dishes from the menu.
        </p>
      </section>

      <section className="aiFinderBox">
        <div className="aiFormGrid">
          <div>
            <label htmlFor="budget">Budget</label>
            <input
              id="budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="Example: 250"
              type="number"
            />
          </div>

          <div>
            <label htmlFor="type">Food Type</label>
            <select id="type" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">Any</option>
              <option value="Veg">Veg</option>
              <option value="Non-Veg">Non-Veg</option>
            </select>
          </div>

          <div>
            <label htmlFor="spice">Spice Level</label>
            <select id="spice" value={spice} onChange={(e) => setSpice(e.target.value)}>
              <option value="">Any</option>
              <option value="Medium">Medium</option>
              <option value="Spicy">Spicy</option>
            </select>
          </div>

          <div>
            <label htmlFor="mood">Mood</label>
            <select id="mood" value={mood} onChange={(e) => setMood(e.target.value)}>
              <option value="">Any</option>
              <option value="Lunch">Lunch</option>
              <option value="Dinner">Dinner</option>
              <option value="Family Meal">Family Meal</option>
              <option value="Quick Bite">Quick Bite</option>
            </select>
          </div>

          <div>
            <label htmlFor="avoid">Avoid / Preference</label>
            <select id="avoid" value={avoid} onChange={(e) => setAvoid(e.target.value)}>
              <option value="">No Preference</option>
              <option value="Don't want Rice Items">Don't want Rice Items</option>
              <option value="Don't want Biryani">Don't want Biryani</option>
              <option value="Want Starters Only">Want Starters Only</option>
            </select>
          </div>
        </div>

        <button className="aiFindBtn" onClick={findFood}>
          Find My Dish
        </button>

        {results.length > 0 && (
          <div className="aiResultsGrid">
            {results.map((item, index) => (
              <div key={item.id} className="aiResultCard">
                <p className="tag">{index === 0 ? "Best Match" : "Other Option"}</p>
                <h2>{item.name}</h2>
                <p>
                  {item.spice} {item.type.toLowerCase()} dish under your selected
                  preference. Good choice for {mood || "your meal"}.
                </p>
                <h3>₹{item.price}</h3>

                <button onClick={() => orderFood(item.name, item.price)}>
                  Order This on WhatsApp
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default AiTasteFinder;
