import React, { useState } from 'react'
import Navbar from './components/layout/Navbar'
import Home from './pages/Home'
import Shop from './pages/Shop'

function App() {
  const [page, setPage] = useState('home')

  const navigate = (p) => setPage(p)

  return (
    <main className="min-h-screen bg-[var(--maris-bg-start)] text-[var(--maris-ink)]">
      <Navbar onNavigate={navigate} />
      {page === 'home' && <Home onNavigate={navigate} />}
      {page === 'shop' && <Shop onNavigate={navigate} />}
    </main>
  )
}

export default App
