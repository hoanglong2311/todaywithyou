import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'Private Functions & Catering - Elgin Restaurant & Wine Bar',
  description: 'Host your special event at Elgin. We offer private dining, corporate events, and catering services in Ho Chi Minh City.',
}

export default function FunctionsPage() {
  return (
    <div className="container-max section-padding py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-12 text-center">
          <strong>Private Functions & Catering</strong>
        </h1>

        <div className="space-y-16">
          {/* Hero Section */}
          <section className="text-center">
            <div className="relative aspect-[16/9] rounded-lg overflow-hidden mb-8">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Private dining at Elgin"
                fill
                className="object-cover"
              />
            </div>
            
            <p className="text-xl leading-relaxed max-w-3xl mx-auto">
              Whether you&#39;re planning an intimate dinner party, corporate event, or special celebration, 
              Elgin provides the perfect setting with our signature Asian-inspired cuisine and natural wines.
            </p>
          </section>

          {/* Services */}
          <section className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Private Dining</h2>
              <ul className="space-y-4 text-lg">
                <li>• Intimate gatherings for 8-20 guests</li>
                <li>• Customized menu options</li>
                <li>• Wine pairing experiences</li>
                <li>• Dedicated service team</li>
              </ul>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold mb-6">Corporate Events</h2>
              <ul className="space-y-4 text-lg">
                <li>• Business dinners and networking</li>
                <li>• Product launches and presentations</li>
                <li>• Team building experiences</li>
                <li>• Flexible space configurations</li>
              </ul>
            </div>
          </section>

          {/* Contact */}
          <section className="text-center bg-gray-50 p-8 rounded-lg">
            <h2 className="text-3xl font-bold mb-6">Plan Your Event</h2>
            <p className="text-lg mb-6">
              Get in touch with our events team to discuss your requirements and create a memorable experience.
            </p>
            
            <div className="space-y-4">
              <p>
                <Link 
                  href="mailto:eat@elginsgn.com?subject=Private Function Inquiry"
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