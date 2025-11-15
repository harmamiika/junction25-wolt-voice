import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeScreen from './screens/HomeScreen';
import VoiceInputScreen from './screens/VoiceInputScreen';
import RecommendationsScreen from './screens/RecommendationsScreen';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/voice" element={<VoiceInputScreen />} />
        <Route path="/recommendations" element={<RecommendationsScreen />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
