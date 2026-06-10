import { useEffect, useState } from "react";

function Booking() {
  const [booking, setBooking] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    people: "",
  });
  const [bookingMessage, setBookingMessage] = useState("");
  const [restaurantData, setRestaurantData] = useState({
    totalTables: "10",
    availableTables: "6",
    status: "Open",
  });

  useEffect(() => {
    const savedData = localStorage.getItem("restaurantData");

    if (savedData) {
      setRestaurantData(JSON.parse(savedData));
    }
  }, []);

  const bookTable = () => {
    if (
      !booking.name ||
      !booking.phone ||
      !booking.date ||
      !booking.time ||
      !booking.people
    ) {
      setBookingMessage("Please fill all booking details.");
      return;
    }

    const message = `New Table Booking Request:\nName: ${booking.name}\nPhone: ${booking.phone}\nDate: ${booking.date}\nTime: ${booking.time}\nPeople: ${booking.people}`;
    const restaurantPhone = "919398518253";
    const whatsappUrl = `https://wa.me/${restaurantPhone}?text=${encodeURIComponent(
      message
    )}`;

    setBookingMessage(
      `Thank you ${booking.name}! Your booking request has been prepared and will be sent on WhatsApp for confirmation.`
    );

    window.open(whatsappUrl, "_blank");

    setBooking({
      name: "",
      phone: "",
      date: "",
      time: "",
      people: "",
    });
  };

  return (
    <div className="page bookingPage">
      <section className="bookingHero">
        <p className="tag">Table Reservation</p>
        <h1>Book Your Table</h1>
        <p>
          Reserve your seat at Rayadu Garu Ruchulu and enjoy traditional Andhra
          flavours with your family and friends.
        </p>
      </section>

      <section className="bookingBox">
        <div className="tableStatusBox">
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
        </div>

        <div className="bookingInfo">
          <h2>Easy Booking</h2>
          <p>
            Fill your details and send the booking request directly through
            WhatsApp. The restaurant can confirm your table quickly.
          </p>

          <div className="bookingHighlights">
            <span>Dine-In</span>
            <span>Family Tables</span>
            <span>Quick Confirmation</span>
          </div>
        </div>

        <div className="bookingFormLarge">
          <input
            value={booking.name}
            onChange={(e) => setBooking({ ...booking, name: e.target.value })}
            placeholder="Your Name"
          />
          <input
            value={booking.phone}
            onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
            placeholder="Phone Number"
          />
          <input
            value={booking.date}
            onChange={(e) => setBooking({ ...booking, date: e.target.value })}
            type="date"
          />
          <input
            value={booking.time}
            onChange={(e) => setBooking({ ...booking, time: e.target.value })}
            type="time"
          />
          <input
            value={booking.people}
            onChange={(e) => setBooking({ ...booking, people: e.target.value })}
            placeholder="Number of People"
            type="number"
          />
          <button onClick={bookTable}>Book on WhatsApp</button>

          {bookingMessage && <p className="bookingMessage">{bookingMessage}</p>}
        </div>
      </section>
    </div>
  );
}

export default Booking;
