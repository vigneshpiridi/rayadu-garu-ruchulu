import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import resImage from "../assets/res.png";

function Home() {
  const [restaurantData, setRestaurantData] = useState({
    todaySpecial: "Chicken Dum Biryani",
    offer: "10% off on selected biryanis today",
    status: "Open",
    totalTables: "10",
    availableTables: "6",
  });

  useEffect(() => {
    const savedData = localStorage.getItem("restaurantData");

    if (savedData) {
      setRestaurantData(JSON.parse(savedData));
    }
  }, []);

  return (
    <div className="page">
      <section className="newHero">
        <div className="heroBg">
          <img src={resImage} alt="Restaurant interior" />
          <div className="heroOverlay"></div>
        </div>

        <div className="newHeroContent">
          <p className="tag">Authentic Telugu Cuisine</p>
          <h1>
            <span>Rayadu Garu Ruchulu</span>
          </h1>
          <p>
            Traditional Telugu flavours, warm cultural ambience, and smart digital
            ordering experience in Vizianagaram.
          </p>

          <div className="heroBadges">
            <span>Authentic Telugu Cuisine</span>
            <span>Dine-In</span>
            <span>Takeaway</span>
            <span>WhatsApp Order</span>
          </div>

          <div className="buttons">
            <Link className="primaryBtn" to="/menu">
              Explore Menu
            </Link>
            <Link className="secondaryBtn" to="/booking">
              Book Table
            </Link>
          </div>
        </div>

        <div className="heroGlassCard">
          <p>Today Special</p>
          <h3>{restaurantData.todaySpecial}</h3>
          <span>{restaurantData.offer}</span>
        </div>
      </section>

      <section className="liveStatusSection">
        <div>
          <span>Restaurant Status</span>
          <h3>{restaurantData.status}</h3>
        </div>
        <div>
          <span>Total Tables</span>
          <h3>{restaurantData.totalTables}</h3>
        </div>
        <div>
          <span>Available Tables</span>
          <h3>{restaurantData.availableTables}</h3>
        </div>
      </section>

      <section className="whySection">
        <h2>Why Rayadu Garu Ruchulu?</h2>
        <div className="whyGrid">
          <div>
            <h3>Telugu Cuisine Identity</h3>
            <p>
              Inspired by authentic local food culture and traditional flavours.
            </p>
          </div>
          <div>
            <h3>Warm Interior Ambience</h3>
            <p>
              A cultural dining space with heritage-inspired wall art and
              lighting.
            </p>
          </div>
          <div>
            <h3>Smart Food Discovery</h3>
            <p>
              AI Taste Finder helps customers choose dishes by budget and mood.
            </p>
          </div>
        </div>
      </section>

      <section className="storySection">
        <div>
          <p className="tag">Why Visit Us?</p>
          <h2>Traditional Taste, Modern Experience</h2>
          <p>
            Rayadu Garu Ruchulu brings local Andhra-style food with a premium
            restaurant experience. From biryanis to starters and curries, every
            dish is presented with rich flavour and homely taste.
          </p>
        </div>

        <div className="storyCard">
          <h3>Made for Vizianagaram Food Lovers</h3>
          <p>
            Quick ordering, table booking, menu browsing, and smart food
            suggestions in one place.
          </p>
        </div>
      </section>

      <section className="homeFeatures">
        <div>
          <h3>Traditional Taste</h3>
          <p>Designed around authentic Andhra food culture.</p>
        </div>
        <div>
          <h3>Smart Ordering</h3>
          <p>Customers can order directly through WhatsApp.</p>
        </div>
        <div>
          <h3>AI Experience</h3>
          <p>Unique AI Taste Finder makes the website different.</p>
        </div>
      </section>

      <section className="popularPreview">
        <p className="tag">Popular Choices</p>
        <h2>Most Loved Dishes</h2>

        <div className="previewGrid">
          <div className="previewDish">
            <span>01</span>
            <h3>Chicken Dum Biryani</h3>
            <p>Classic flavour with traditional dum aroma.</p>
          </div>
          <div className="previewDish">
            <span>02</span>
            <h3>Gongura Chicken Biryani</h3>
            <p>Spicy Andhra-style biryani with tangy gongura taste.</p>
          </div>
          <div className="previewDish">
            <span>03</span>
            <h3>Crispy Corn</h3>
            <p>Perfect crunchy starter for quick bites.</p>
          </div>
        </div>

        <Link className="primaryBtn smallCenterBtn" to="/menu">
          View Full Menu
        </Link>
      </section>

      <section className="aiPreview">
        <div>
          <p className="tag">AI Taste Finder</p>
          <h2>Not sure what to eat?</h2>
          <p>
            Tell your mood, budget, spice level, and veg/non-veg preference.
            The website suggests the best dish from the menu.
          </p>
        </div>
        <Link className="primaryBtn" to="/ai">
          Try Now
        </Link>
      </section>

      <section className="serviceSection">
        <div>
          <h3>Dine-In</h3>
          <p>Enjoy food with family and friends.</p>
        </div>
        <div>
          <h3>Takeaway</h3>
          <p>Order and pick up your favourite dishes.</p>
        </div>
        <div>
          <h3>WhatsApp Order</h3>
          <p>Quick ordering directly from the website.</p>
        </div>
      </section>

      <section className="finalCta">
        <h2>Experience Traditional Taste in a Smarter Way</h2>
        <p>
          Explore menu, get AI food suggestions, and book your table easily.
        </p>

        <div className="buttons centerButtons">
          <Link className="primaryBtn" to="/booking">
            Book Table
          </Link>
          <Link className="secondaryBtn" to="/contact">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
