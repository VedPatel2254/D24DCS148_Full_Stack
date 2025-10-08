import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';

function App() {
  return (
    <Router>
      <div className="App">
        <h1>User Authentication Portal</h1>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<div><a href="/register">Register</a> | <a href="/login">Login</a></div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
