import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainPage from './mainpage';
import Asia from './asia';
import Africa from './africa';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/asia" element={<Asia />} />
          <Route path="/africa" element={<Africa />} />
          <Route path="/news" element={<h1>News Page</h1>} />
          <Route path="/contact" element={<h1>Contact Page</h1>} />
          <Route path="/about" element={<h1>About Page</h1>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
