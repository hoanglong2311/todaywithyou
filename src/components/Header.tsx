'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { navigationItems, reservationLink } from '@/data/navigation'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="container-max section-padding">
        <div className="flex items-center justify-between py-4">
          {/* Skip to Content Link */}
          <Link 
            href="#main-content" 
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary-green text-white px-4 py-2 rounded"
          >
            Skip to Content
          </Link>

          {/* Logo */}
          <Link href="/" className="flex items-center" aria-label="Home">
            <Image
              src="/images/logo.svg"
              alt="Today With You logo"
              width={140}
              height={32}
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8" role="navigation">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${
                  pathname === item.href ? 'text-primary-green' : 'text-black'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Reservation Button & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Link
              href={reservationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary hidden md:block"
            >
              RESERVATIONS
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-gray-100" role="navigation">
            <div className="flex flex-col space-y-4">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${
                    pathname === item.href ? 'text-primary-green' : 'text-black'
                  }`}
                  onClick={toggleMenu}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={reservationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-4 text-center"
                onClick={toggleMenu}
              >
                RESERVATIONS
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}