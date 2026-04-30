import Navbar from './Navbar'
import Footer from './Footer'

interface PageWrapperProps {
  children: React.ReactNode
}

export default function PageWrapper({ children }: PageWrapperProps) {
  return (
    <main>
      <Navbar />
      {children}
      <Footer />
    </main>
  )
}
