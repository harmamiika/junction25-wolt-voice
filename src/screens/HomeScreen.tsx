import { Link } from 'react-router-dom';
import '../styles/HomeScreen.css';

function HomeScreen() {
  return (
    <div className="home-screen">
      <Link to="/voice" className="screenshot-link">
        <img 
          src="/Wolt.png" 
          alt="Wolt App Screenshot" 
          className="screenshot-image"
        />
      </Link>
    </div>
  );
}

export default HomeScreen;

