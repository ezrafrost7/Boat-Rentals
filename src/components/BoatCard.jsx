import { Link } from 'react-router-dom';

export default function BoatCard({ boat }) {
  return (
    <div className="boat-card">
      <div className="boat-card-image-wrapper">
        <img src={boat.image} alt={boat.name} className="boat-card-image" />
        <span className="boat-card-type">{boat.type}</span>
      </div>
      <div className="boat-card-body">
        <h3 className="boat-card-name">{boat.name}</h3>
        <div className="boat-card-details">
          <span>{boat.length}</span>
          <span className="dot">·</span>
          <span>Up to {boat.capacity} guests</span>
        </div>
        <p className="boat-card-description">{boat.description}</p>
        <div className="boat-card-footer">
          <div className="boat-card-price">
            <span className="price">${boat.pricePerDay}</span>
            <span className="per-day">/ day</span>
          </div>
          <Link to={`/boat/${boat.id}`} className="btn btn-primary">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
