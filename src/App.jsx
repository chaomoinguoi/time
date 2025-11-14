import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Timer from './pages/Timer.jsx';
import History from './pages/History.jsx';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Timer />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </Router>
  );
}
