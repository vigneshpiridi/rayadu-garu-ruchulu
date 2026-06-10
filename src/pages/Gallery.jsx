function Gallery() {
  return (
    <div className="page galleryPage">
      <section className="galleryHero">
        <p className="tag">Food Gallery</p>
        <h1>Fresh Food. Traditional Taste.</h1>
        <p>
          Explore a visual taste of biryanis, starters, curries, desserts, and
          restaurant ambience.
        </p>
      </section>

      <section className="galleryGrid">
        <div className="galleryCard largeCard">
          <span>Biryani</span>
          <h3>Signature Andhra Biryani</h3>
        </div>

        <div className="galleryCard">
          <span>Starters</span>
          <h3>Crispy & Spicy Starters</h3>
        </div>

        <div className="galleryCard">
          <span>Curries</span>
          <h3>Rich Traditional Curries</h3>
        </div>

        <div className="galleryCard wideCard">
          <span>Desserts</span>
          <h3>Sweet Finishing Touch</h3>
        </div>

        <div className="galleryCard">
          <span>Dining</span>
          <h3>Family Friendly Restaurant Experience</h3>
        </div>
      </section>
    </div>
  );
}

export default Gallery;
