import { Link } from 'react-router-dom';
import { useState } from 'react';
import '../styles/VoiceInputScreen.css';

function VoiceInputScreen() {
  const [priceRange, setPriceRange] = useState('any');
  const [deliveryTime, setDeliveryTime] = useState('any');

  return (
    <div className="voice-input-screen">
      {/* Voice input modal */}
      <Link to="/recommendations" className="voice-modal-link">
        <div className="voice-modal">
          <div className="microphone-icon">
            <svg viewBox="0 0 24 24" width="60" height="60" fill="currentColor">
              <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
              <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
            </svg>
          </div>
          <p className="voice-prompt">What's your situation?</p>
          
          {/* Filter buttons */}
          <div className="filter-section">
            <div className="filter-row">
              <span className="filter-label">Price range:</span>
              <div className="filter-buttons">
                <button
                  className={`filter-button ${priceRange === 'any' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); setPriceRange('any'); }}
                >
                  any
                </button>
                <button
                  className={`filter-button ${priceRange === 'low' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); setPriceRange('low'); }}
                >
                  low
                </button>
                <button
                  className={`filter-button ${priceRange === 'medium' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); setPriceRange('medium'); }}
                >
                  medium
                </button>
              </div>
            </div>
            
            <div className="filter-row">
              <span className="filter-label">Delivery time:</span>
              <div className="filter-buttons">
                <button
                  className={`filter-button ${deliveryTime === 'any' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); setDeliveryTime('any'); }}
                >
                  any
                </button>
                <button
                  className={`filter-button ${deliveryTime === 'short' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); setDeliveryTime('short'); }}
                >
                  short
                </button>
                <button
                  className={`filter-button ${deliveryTime === 'medium' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); setDeliveryTime('medium'); }}
                >
                  medium
                </button>
              </div>
            </div>
          </div>
        </div>
      </Link>

      {/* Example queries */}
      <div className="example-queries">
        <div className="example-query">
          "I have a party tonight for 10 people and we would like to have some light snacks"
        </div>
        <div className="example-query">
          "Im hungry and craving a cheap but quality burger"
        </div>
      </div>
    </div>
  );
}

export default VoiceInputScreen;
