
import { Outlet } from 'react-router-dom'

import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import BackToTop from '@/components/ui/BackToTop'

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <main id="main-content" className="min-h-screen pt-20">
        <Outlet />
      </main>

      <Footer />
      <BackToTop />
    </>
  )
}
