import Link from 'next/link'
import { MapPin, Mail, Phone, Instagram } from 'lucide-react'
import ContactForm from '@/components/ContactForm'

export const metadata = {
  title: 'Contact - Elgin Restaurant & Wine Bar',
  description: 'Get in touch with Elgin restaurant. Find our location, hours, contact information, and send us a message.',
}

export default function ContactPage() {
  return (
    <div className="container-max section-padding py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-12 text-center">
          <strong>Contact us</strong>
        </h1>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <div className="mb-8">
              <p className="text-lg mb-4">
                <strong>DINNER</strong> | Monday-Saturday 6pm-late, Sunday 5pm-9pm
              </p>
              
              <div className="space-y-4">
                <p className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-primary-green" />
                  <Link 
                    href="https://g.co/kgs/CvmdG27"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary-green transition-colors"
                  >
                    📍 27 Mac Dinh Chi, Dakao Ward, Ho Chi Minh City
                  </Link>
                </p>
                
                <p className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary-green" />
                  <Link 
                    href="mailto:eat@elginsgn.com"
                    className="hover:text-primary-green transition-colors"
                  >
                    ✉️ eat@elginsgn.com
                  </Link>
                </p>
                
                <p className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-primary-green" />
                  <Link 
                    href="tel:02835352957"
                    className="hover:text-primary-green transition-colors"
                  >
                    📞 028 3535 2957
                  </Link>
                </p>
              </div>
            </div>

            {/* Instagram Gallery Placeholder */}
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <Link
                  key={i}
                  href="https://www.instagram.com/todaywithyou.vn/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aspect-square bg-gray-200 hover:bg-gray-300 transition-colors rounded-lg flex items-center justify-center group"
                >
                  <Instagram className="h-8 w-8 text-gray-400 group-hover:text-gray-600 transition-colors" />
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}