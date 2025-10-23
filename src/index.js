import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { initializeSampleData } from './utils/initialData';
import './styles/App.css';

// Initialize sample data
initializeSampleData();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);