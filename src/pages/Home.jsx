import { useState } from 'react';
import BoatCard from '../components/BoatCard';
import boats from '../data/boats';

const BOAT_TYPES = ['All', ...new Set(boats.map((b) => b.type))];

export default function Home() {
  const [filter, setFilter] = useState('All');

  const filteredBoats =
    filter === 'All' ? boats : boats.filter((b) => b.type === filter);

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-content">
          <h1>Find Your Perfect Day on the Water</h1>
          <p>
            Browse our fleet of well-maintained boats and reserve your dates in
            just a few clicks.
          </p>
        </div>
      </section>

      <section className="fleet-section" id="fleet">
        <div className="section-header">
          <h2>Our Fleet</h2>
          <div className="filter-bar">
            {BOAT_TYPES.map((type) => (
              <button
                key={type}
                className={`filter-btn ${filter === type ? 'active' : ''}`}
                onClick={() => setFilter(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
        <div className="boat-grid">
          {filteredBoats.map((boat) => (
            <BoatCard key={boat.id} boat={boat} />
          ))}
        </div>
      </section>
    </div>
  );
}
