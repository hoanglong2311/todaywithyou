import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'Gift Cards - Elgin Restaurant & Wine Bar',
  description: 'Give the gift of exceptional dining at Elgin. Purchase gift cards for friends and family to enjoy our Asian-inspired cuisine and natural wines.',
}

export default function GiftCardsPage() {
  return (
    <div className="container-max section-padding py-16">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-12">
          <strong>Gift Cards</strong>
        </h1>

        <div className="space-y-16">
          {/* Hero Section */}
          <section>
            <div className="relative aspect-[16/9] rounded-lg overflow-hidden mb-8">
              <Image
                src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Gift card presentation"
                fill
                className="object-cover"
              />
            </div>
            
            <p className="text-xl leading-relaxed max-w-3xl mx-auto mb-8">
              Share the Elgin experience with your loved ones. Our gift cards are perfect for any occasion 
              and can be used for any dining experience at our restaurant.
            </p>
          </section>

          {/* Gift Card Options */}
          <section className="grid md:grid-cols-3 gap-8">
            <div className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold mb-4">Dinner for Two</h3>
              <p className="text-3xl font-bold text-primary-green mb-4">1,500,000 VND</p>
              <p className="text-gray-600 mb-6">Perfect for a romantic evening or special celebration</p>
              <button className="btn-primary w-full">Purchase</button>
            </div>
            
            <div className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold mb-4">Group Experience</h3>
              <p className="text-3xl font-bold text-primary-green mb-4">3,000,000 VND</p>
              <p className="text-gray-600 mb-6">Ideal for small groups and family gatherings</p>
              <button className="btn-primary w-full">Purchase</button>
            </div>
            
            <div className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold mb-4">Custom Amount</h3>
              <p className="text-3xl font-bold text-primary-green mb-4">Any Value</p>
              <p className="text-gray-600 mb-6">Choose your preferred amount</p>
              <button className="btn-primary w-full">Purchase</button>
            </div>
          </section>

          {/* Terms */}
          <section className="bg-gray-50 p-8 rounded-lg text-left">
            <h2 className="text-2xl font-bold mb-6 text-center">Terms & Conditions</h2>
            <ul className="space-y-2 text-gray-700">
              <li>• Gift cards are valid for 12 months from the date of purchase</li>
              <li>• Cannot be exchanged for cash or refunded</li>
              <li>• Must be presented at time of dining</li>
              <li>• Can be used for food and beverages only</li>
              <li>• Not valid during special events or holidays</li>
              <li>• Reservations recommended</li>
            </ul>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-3xl font-bold mb-6">Questions?</h2>
            <p className="text-lg mb-6">
              Contact us for assistance with gift card purchases or any questions about our dining experience.
            </p>
            
            <div className="space-y-4">
              <p>
                <Link 
                  href="mailto:eat@elginsgn.com?subject=Gift Card Inquiry"
                  className="text-primary-green hover:underline font-semibold"
                >
                  eat@elginsgn.com
                </Link>
              </p>
              <p>
                <Link 
                  href="tel:02835352957"
                  className="text-primary-green hover:underline font-semibold"
                >
                  028 3535 2957
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}