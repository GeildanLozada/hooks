import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import ReviewUseCallback from './ReviewUseCallback.jsx'
import ReviewUseEffect from './ReviewUseEffect.jsx'
import ReviewUseRef from './ReviewUseRef.jsx'
import './App.css'

function Home() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>
    </>
  )
}

function App() {
  return (
    <div>
      {/* Navigation Menu */}
      <nav style={{ padding: '20px', backgroundColor: '#f0f0f0' }}>
        <Link to="/" style={{ marginRight: '20px' }}>Home</Link>
        <Link to="/ReviewUseCallback">UseCallback</Link>
        <Link to="/ReviewUseEffect">UseEffect</Link>
        <Link to="/ReviewUseRef">UseRef</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ReviewUseCallback" element={<ReviewUseCallback />} />
        <Route path="/ReviewUseEffect" element={<ReviewUseEffect />} />
        <Route path="/ReviewUseRef" element={<ReviewUseRef />} />
      </Routes>
    </div>
  )
}

export default App