import React from 'react' // We are importing the react library
import ReactDOM from 'react-dom/client' // imports the React DOM rendering API (the newer root API).
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { AudioProvider } from './context/AudioContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AudioProvider>
        <App />
      </AudioProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
