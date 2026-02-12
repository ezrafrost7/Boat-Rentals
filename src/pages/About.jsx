import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="page">
      <div className="about-page">
        <section className="about-hero">
          <h1>About Blue Horizon Rentals</h1>
          <p>
            We've been helping families, friends, and adventurers make memories
            on the water since 2020. Our fleet is meticulously maintained and our
            team is passionate about getting you out on the water safely and
            comfortably.
          </p>
        </section>

        <section className="about-values">
          <div className="value-card">
            <div className="value-icon">&#9875;</div>
            <h3>Safety First</h3>
            <p>
              Every vessel in our fleet undergoes regular inspections and is
              equipped with all required safety gear. We provide a thorough
              briefing before every rental.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">&#9733;</div>
            <h3>Quality Fleet</h3>
            <p>
              From kayaks to yachts, our boats are clean, well-maintained, and
              ready for your adventure. We invest in our fleet so you can focus
              on having fun.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">&#9829;</div>
            <h3>Great Service</h3>
            <p>
              Our team is available on the dock and by phone to make sure your
              experience is seamless from booking to return.
            </p>
          </div>
        </section>

        <section className="about-cta">
          <h2>Ready to get on the water?</h2>
          <Link to="/" className="btn btn-primary">
            Browse Our Fleet
          </Link>
        </section>
      </div>
    </div>
  );
}
