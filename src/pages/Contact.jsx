function Contact() {
  const phone = "919398518253";

  const openWhatsApp = () => {
    const message = "Hi, I want to contact Rayadu Garu Ruchulu.";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="page contactPage">
      <section className="contactHero">
        <p className="tag">Visit Us</p>
        <h1>Contact Rayadu Garu Ruchulu</h1>
        <p>
          Find us in Vizianagaram and enjoy traditional Andhra taste with dine-in,
          takeaway, and quick ordering support.
        </p>
      </section>

      <section className="contactBox">
        <div className="contactDetails">
          <h2>Restaurant Details</h2>

          <div className="contactItem">
            <span>Location</span>
            <p>RTC Area, Vizianagaram</p>
          </div>

          <div className="contactItem">
            <span>Services</span>
            <p>Dine-In • Takeaway • WhatsApp Order</p>
          </div>

          <div className="contactItem">
            <span>Phone</span>
            <p>Testing Number: 9398518253</p>
          </div>

          <button onClick={openWhatsApp}>Chat on WhatsApp</button>
        </div>

        <div className="mapBox">
          <h3>Google Map Location</h3>
          <p>
            Tap below to open Rayadu Garu Ruchulu exact location in Google Maps.
          </p>
          <a
            href="https://maps.app.goo.gl/FufLQtRKd1N91iFCA"
            target="_blank"
            rel="noreferrer"
          >
            Open in Google Maps
          </a>
        </div>
      </section>
    </div>
  );
}

export default Contact;
