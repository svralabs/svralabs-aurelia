import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AureliaWhereTheHorizonSlowsDown from './pages/AureliaWhereTheHorizonSlowsDown';
import AureliaJourneyIntoTheStillness from './pages/AureliaJourneyIntoTheStillness';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<AureliaWhereTheHorizonSlowsDown />} />
<Route path='/aurelia-where-the-horizon-slows-down' element={<AureliaWhereTheHorizonSlowsDown />} />
<Route path='/aurelia-journey-into-the-stillness' element={<AureliaJourneyIntoTheStillness />} />
        <Route path="*" element={<AureliaWhereTheHorizonSlowsDown />} />
      </Routes>
    </BrowserRouter>
  );
}
