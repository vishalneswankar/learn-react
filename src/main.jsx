import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'
import './css/style.scss'
import App from './App.jsx'
import Header from './component/Top'
import Left from './component/Left'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header/>
    <Left/>
    <App />
  </StrictMode>,
)
