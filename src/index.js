import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Глобальные стили для всех библиотек:
import 'bootstrap/dist/css/bootstrap.min.css';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);