import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './estilos.css';
import { semearPrimeiraVisita } from './armazenamento.js';

semearPrimeiraVisita();

createRoot(document.getElementById('root')).render(<App />);
