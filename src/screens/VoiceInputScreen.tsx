import { Link } from 'react-router-dom';
import '../styles/VoiceInputScreen.css';

function VoiceInputScreen() {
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
