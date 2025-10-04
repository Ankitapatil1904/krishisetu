// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
// 1. Import the BrowserRouter component
import { BrowserRouter } from 'react-router-dom'; 
import './index.css'; 
import App from './App'; 

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* 2. Wrap App component with BrowserRouter */}
    <BrowserRouter> 
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
// We removed the import and call to 'reportWebVitals' that caused the error.