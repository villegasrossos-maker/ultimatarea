
import { createRoot } from 'react-dom/client'
import './index.css'
import Navidad from './Navidad.jsx';

import {BrowserRouter} from 'react-router-dom';
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Navidad/>
  </BrowserRouter>
    
  
)
