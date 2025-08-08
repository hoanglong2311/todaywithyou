import Link from 'next/link'
import { Mail, Phone, MapPin, Instagram } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-20">
      <div className="container-max section-padding py-16">
        {/* Main Footer Content */}
        <div className="text-center">
          {/* Brand Tagline */}
          <h1 className="text-4xl md:text-5xl font-bold mb-8">
            <span className="block">Tasty Bites</span>
            <span className="block">Funky Wines</span>
          </h1>

          {/* Logo */}
          <Link href="/" className="inline-block mb-8">
            <span className="text-brand text-primary-green">elgin</span>
          </Link>

          {/* Contact Information */}
          <div className="space-y-4 mb-8">
            <p className="flex items-center justify-center space-x-2">
              <MapPin className="h-5 w-5" />
              <Link 
                href="https://g.co/kgs/CvmdG27"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-green transition-colors"
              >
                📍 27 Mac Dinh Chi, Dakao Ward, Ho Chi Minh City
              </Link>
            </p>
            
            <div className="flex items-center justify-center space-x-6">
              <Link 
                href="mailto:eat@elginsgn.com"
                className="flex items-center space-x-2 hover:text-primary-green transition-colors"
              >
                <Mail className="h-5 w-5" />
                <span>eat@elginsgn.com</span>
              </Link>
              
              <Link 
                href="tel:02835352957"
                className="flex items-center space-x-2 hover:text-primary-green transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>028 3535 2957</span>
              </Link>
            </div>
          </div>

          {/* Instagram Gallery Placeholder */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 max-w-2xl mx-auto">
            {[1, 2, 3, 4].map((i) => (
              <Link
                key={i}
                href="https://www.instagram.com/todaywithyou.vn/"
                target="_blank"
                rel="noopener noreferrer"
                className="aspect-square bg-gray-200 hover:bg-gray-300 transition-colors rounded-lg flex items-center justify-center"
              >
                <Instagram className="h-8 w-8 text-gray-400" />
              </Link>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-sm text-gray-600 border-t border-gray-200 pt-8">
            <p>
              © {currentYear}{' '}
              <Link href="/" className="hover:text-primary-green transition-colors">
                Elgin
              </Link>
              . All Rights Reserved. Website by{' '}
              <Link
                href="https://www.linkedin.com/in/thomastuannguyen/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-green transition-colors"
              >
                Thomas
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}