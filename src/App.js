import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import FramerFirst from './pages/home';
import HoverButtonAnimation from './pages/hover-button';
import LearningAboutVariants from './pages/variants';
import HooksInMotions from './pages/hooks';
import FramerLayouts from './pages/layouts';

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-100">
      <h1 className="text-2xl font-bold">Home Page</h1>
      <Link to="/about" className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg shadow">
        Go to About
      </Link>
    </div>
  );
}

function About() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-yellow-100">
      <h1 className="text-2xl font-bold">About Page</h1>
      <Link to="/" className="mt-4 px-4 py-2 bg-green-500 text-white rounded-lg shadow">
        Back to Home
      </Link>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FramerFirst />} />  
        <Route path="/hover-button" element={<HoverButtonAnimation />} />
        <Route path="/Variants-animation" element={<LearningAboutVariants />} />
        <Route path="/hooks-motion" element={<HooksInMotions />} />
        <Route path="/hooks-layouts" element={<FramerLayouts />} />
      </Routes>
    </Router>
  );
}

export default App;
