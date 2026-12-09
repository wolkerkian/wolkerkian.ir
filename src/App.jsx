import { useLayoutEffect } from 'react'
import { Link, Routes, Route, useLocation, useNavigationType } from 'react-router-dom'

import Header from './components/Header'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CyberSecurity from './components/CyberSecurity'
import WebDev from './components/WebDev'
import ForexAuto from './components/ForexAuto'
import Experiances from './components/Experiances'
import WriteUp from './components/WriteUp'
import { writeups } from './components/writeups/writeups'

export default function App() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  useLayoutEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigationType])

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <div className="sticky top-0 z-50">
        <Header />
        <Navbar />
      </div>

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/cyber-security" element={<CyberSecurity />} />
        <Route path="/web-development" element={<WebDev />} />
        <Route path="/forex-automation" element={<ForexAuto />} />
        <Route path="/experiences" element={<Experiances />} />
        <Route path="/write-up" element={<WriteUp />} />
        {writeups.map((writeup) => {
          const { path, Component } = writeup
          return <Route key={path} path={path} element={<Component />} />
        })}
        <Route path="*" element={
          <main className="mx-auto max-w-3xl px-6 py-16 text-center">
            <h1 className="mb-4 text-4xl font-bold">Page not found</h1>
            <Link to="/" className="text-blue-700 underline dark:text-blue-300">
              Back to the portfolio
            </Link>
          </main>
        } />
      </Routes>
    </div>
  )
}
