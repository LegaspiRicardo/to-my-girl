
import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import BackgroundMusic from './components/BackgroundMusic'
import Home from './pages/Home'
import AboutHer from './pages/AboutHer'
import MyFeelings from './pages/MyFeelings'
import Memories from './pages/Memories'
import SecretMessage from './pages/SecretMessage'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-700  to-pink-400">
      <Navigation />
      <BackgroundMusic /> 
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-her" element={<AboutHer />} />
          <Route path="/my-feelings" element={<MyFeelings />} />
          <Route path="/memories" element={<Memories />} />
          <Route path="/secret-message" element={<SecretMessage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App