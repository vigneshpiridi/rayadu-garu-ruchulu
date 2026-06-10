import { useState } from "react";

function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState("");

  const [restaurantData, setRestaurantData] = useState({
    todaySpecial: "Chicken Dum Biryani",
    whatsappNumber: "919398518253",
    status: "Open",
    offer: "10% off on selected biryanis today",
    totalTables: "10",
    availableTables: "6",
  });

  const [savedMessage, setSavedMessage] = useState("");

  const loginAdmin = () => {
    if (password === "admin123") {
      setIsLoggedIn(true);
    } else {
      alert("Wrong password");
    }
  };

  const saveChanges = () => {
    localStorage.setItem("restaurantData", JSON.stringify(restaurantData));
    setSavedMessage("Changes saved successfully for demo.");
  };

  if (!isLoggedIn) {
    return (
      <div className="adminPage">
        <section className="adminHero">
          <h1>Owner Access</h1>
          <p>Admin Login. Only restaurant owner can access this dashboard.</p>
        </section>

        <div className="adminLoginBox">
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={loginAdmin}>Login</button>
        </div>
      </div>
    );
  }

  return (
    <div className="adminPage">
      <section className="adminHero">
        <h1>Owner Control Panel</h1>
        <p>
          Admin Dashboard. Update restaurant details like today special, WhatsApp
          number, offer, and opening status.
        </p>
      </section>

      <section className="adminBox">
        <div className="adminForm">
          <label>Today Special</label>
          <input
            value={restaurantData.todaySpecial}
            onChange={(e) =>
              setRestaurantData({
                ...restaurantData,
                todaySpecial: e.target.value,
              })
            }
          />

          <label>WhatsApp Number</label>
          <input
            value={restaurantData.whatsappNumber}
            onChange={(e) =>
              setRestaurantData({
                ...restaurantData,
                whatsappNumber: e.target.value,
              })
            }
          />

          <label>Restaurant Status</label>
          <select
            value={restaurantData.status}
            onChange={(e) =>
              setRestaurantData({
                ...restaurantData,
                status: e.target.value,
              })
            }
          >
            <option value="Open">Open</option>
            <option value="Closed">Closed</option>
          </select>

          <label>Today Offer</label>
          <input
            value={restaurantData.offer}
            onChange={(e) =>
              setRestaurantData({
                ...restaurantData,
                offer: e.target.value,
              })
            }
          />

          <label>Total Tables</label>
          <input
            value={restaurantData.totalTables}
            onChange={(e) =>
              setRestaurantData({
                ...restaurantData,
                totalTables: e.target.value,
              })
            }
          />

          <label>Available Tables</label>
          <input
            value={restaurantData.availableTables}
            onChange={(e) =>
              setRestaurantData({
                ...restaurantData,
                availableTables: e.target.value,
              })
            }
          />

          <button onClick={saveChanges}>Save Changes</button>
          {savedMessage && <p className="adminMessage">{savedMessage}</p>}
        </div>

        <div className="adminPreview">
          <h2>Live Preview</h2>
          <h3>Today Special</h3>
          <p>{restaurantData.todaySpecial}</p>
          <h3>Offer</h3>
          <p>{restaurantData.offer}</p>
          <h3>Status</h3>
          <p>Status: {restaurantData.status}</p>
          <h3>Total Tables</h3>
          <p>Total Tables: {restaurantData.totalTables}</p>
          <h3>Available Tables</h3>
          <p>Available Tables: {restaurantData.availableTables}</p>
          <h3>WhatsApp</h3>
          <p>WhatsApp: {restaurantData.whatsappNumber}</p>
        </div>
      </section>
    </div>
  );
}

export default Admin;
