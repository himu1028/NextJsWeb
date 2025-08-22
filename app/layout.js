import Navbar from '@/Components/Navbar'
import './globals.css'
import Footer from '@/Components/Footer'

export const metadata = {
  title: 'MyShop',
  description: 'A simple Next.js product app',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className='bg-gray-400'>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
