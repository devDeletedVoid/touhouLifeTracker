import React from "react";
import './index.css'
import App from './components/App.tsx';
import { createRoot } from 'react-dom/client';

const container : any = document.getElementById('app');
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <App /> 
  </React.StrictMode>
);