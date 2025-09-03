import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import BmiCalculator from './Component/BmiCalculator'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BmiCalculator />
  </StrictMode>,
)
