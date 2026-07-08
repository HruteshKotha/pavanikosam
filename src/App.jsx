import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import EnvelopeIntro from './pages/EnvelopeIntro';
import MessagePage from './pages/MessagePage';
import { CustomCursor } from './components/CustomCursor';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/envelope" element={<EnvelopeIntro />} />
        <Route path="/message" element={<MessagePage />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white selection:bg-brand-pink/30 cursor-none">
        <CustomCursor />
        <AnimatedRoutes />
      </div>
    </Router>
  );
}

export default App;
