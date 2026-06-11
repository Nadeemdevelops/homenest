"use client";

import { useState } from "react";

const properties = [
  {
    id: 1,
    title: "Cozy Family Home",
    price: "$320,000",
    location: "Austin, TX",
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=220&fit=crop&auto=format",
    style: "card",
  },
  {
    id: 2,
    title: "Modern Downtown Loft",
    price: "$495,000",
    location: "Houston, TX",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=260&fit=crop&auto=format",
    style: "card",
  },
  {
    id: 3,
    title: "Suburban Retreat",
    price: "$275,000",
    location: "Dallas, TX",
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=200&fit=crop&auto=format",
    style: "propertyBox",
  },
  {
    id: 4,
    title: "Luxury Villa",
    price: "$1,200,000",
    location: "Miami, FL",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=280&fit=crop&auto=format",
    style: "propertyBox",
  },
  {
    id: 5,
    title: "Starter Condo",
    price: "$189,000",
    location: "Austin, TX",
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=220&fit=crop&auto=format",
    style: "itemCard",
  },
  {
    id: 6,
    title: "Lake View Cottage",
    price: "$410,000",
    location: "San Antonio, TX",
    img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&h=240&fit=crop&auto=format",
    style: "itemCard",
  },
];

export default function Home() {
  const [query, setQuery] = useState("");

  const filtered = properties.filter((p) => {
    const q = query.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-logo">
          Home<span>Nest</span>
        </div>
        <ul className="nav-links">
          <li>
            <a href="#hero">Home</a>
          </li>
          <li>
            <a href="#properties">Properties</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <h1>Find Your Dream Home Today</h1>
        <p>
          Explore thousands of listings across the country. Your perfect home is
          just a search away.
        </p>
        <div className="hero-search">
          <input
            type="text"
            placeholder="Search by city, zip or neighborhood..."
          />
          <button className="hero-btn">Search</button>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="properties" id="properties">
        <h2>Featured Properties</h2>
        <p>Hand-picked homes just for you</p>

        <div className="filter-bar">
          <input
            type="text"
            placeholder="Filter by location or title..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="properties-grid">
          {filtered.length === 0 && (
            <p className="no-results">No properties match your search.</p>
          )}

          {filtered.map((p) => {
            if (p.style === "card") {
              return (
                <div className="card" key={p.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt={p.title} />
                  <div className="card-body">
                    <h3>{p.title}</h3>
                    <p className="price">{p.price}</p>
                    <p className="location">📍 {p.location}</p>
                  </div>
                </div>
              );
            }

            if (p.style === "propertyBox") {
              return (
                <div className="propertyBox" key={p.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt={p.title} />
                  <div className="info">
                    <h3>{p.title}</h3>
                    <p className="price">{p.price}</p>
                    <p className="location">📍 {p.location}</p>
                  </div>
                </div>
              );
            }

            return (
              <div className="itemCard" key={p.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={p.title} />
                <div className="details">
                  <h3>{p.title}</h3>
                  <p className="price">{p.price}</p>
                  <p className="location">📍 {p.location}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <h2>About HomeNest Realty</h2>
        <p>
          HomeNest Realty was founded in 2009 with a single mission: to make
          finding your perfect home as simple and stress-free as possible. Based
          in Austin, Texas, we have helped over 12,000 families across the
          United States find homes that match their lifestyle and budget.
        </p>
        <p style={{ marginTop: "16px", fontSize: "14px" }}>
          Our team of experienced agents works around the clock to bring you the
          most accurate and up-to-date listings. Whether you&apos;re a
          first-time buyer, upgrading your family home, or searching for an
          investment property — HomeNest has you covered. We believe everyone
          deserves a place to call home.
        </p>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <h2>Get In Touch</h2>

        <div className="contact-info">
          <p>
            📞 Phone: <a href="tel:+13462090173">+1 (346) 209 0173</a>
          </p>
          <p>
            ✉️ Email:{" "}
            <a href="mailto:nadsheikh.develops@gmail.com">
              nadsheikh.develops@gmail.com
            </a>
          </p>
        </div>

        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Message sent! We will get back to you soon.");
          }}
        >
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message..." required></textarea>
          <button type="submit" className="submit-btn">
            Send Message
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-columns">
          <div className="footer-col">
            <h3>HomeNest Realty</h3>
            <p>
              Your trusted partner in finding the perfect property. Serving
              buyers and sellers nationwide since 2009.
            </p>
          </div>

          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <a href="#hero">Home</a>
              </li>
              <li>
                <a href="#properties">Properties</a>
              </li>
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-col" style={{ marginLeft: "auto" }}>
            <h3>Contact Us</h3>
            <p className="footer-contact-item">
              📞 <a href="tel:+13462090173">+1 (346) 209 0173</a>
            </p>
            <p className="footer-contact-item">
              ✉️{" "}
              <a href="mailto:nadsheikh.develops@gmail.com">
                nadsheikh.develops@gmail.com
              </a>
            </p>
            <p className="footer-contact-item" style={{ marginTop: "8px" }}>
              123 Realty Blvd, Austin, TX 78701
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2024 HomeNest Realty. All rights reserved.</span>
          <span>Privacy Policy | Terms of Service</span>
        </div>
      </footer>
    </div>
  );
}
