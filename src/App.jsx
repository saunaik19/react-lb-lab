import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>TThis request is Served by:</h1>
      <h2>{window.location.hostname}</h2>
    </div>
  );
}
export default App
