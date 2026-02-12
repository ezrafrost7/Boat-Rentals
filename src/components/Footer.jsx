export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>Blue Horizon Rentals</h3>
          <p>Making memories on the water since 2020.</p>
        </div>
        <div className="footer-links">
          <div>
            <h4>Contact</h4>
            <p>info@bluehorizonrentals.com</p>
            <p>(555) 123-4567</p>
          </div>
          <div>
            <h4>Location</h4>
            <p>123 Marina Drive</p>
            <p>Lakeside, CA 92040</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Blue Horizon Rentals. All rights reserved.</p>
      </div>
    </footer>
  );
}
