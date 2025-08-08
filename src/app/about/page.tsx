import Image from 'next/image'
import Link from 'next/link'
import { reservationLink } from '@/data/navigation'

export const metadata = {
  title: 'About Elgin - Restaurant & Wine Bar',
  description: 'Learn about Elgin\'s story, philosophy, and team. Discover how we bring vibrant Hong Kong street energy to Saigon\'s dining scene.',
}

export default function AboutPage() {
  return (
    <div className="container-max section-padding py-16">
      <article className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-12 text-center">
          <strong>About Elgin</strong>
        </h1>

        <div className="prose prose-lg max-w-none space-y-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Elgin restaurant interior"
                fill
                className="object-cover"
              />
            </div>
            
            <div className="space-y-6">
              <p className="text-lg leading-relaxed">
                The name Elgin is a nod to the street name in Hong Kong where our founders met, and serves as the inspiration behind the restaurant&#39;s food concept. The street itself is a bustling hub lined with mom & pop eateries to Michelin-starred restaurants serving a range of flavors and cuisines. We wanted to bring this vibrant energy and diversity to the forefront of our concept against the backdrop of Saigon.
              </p>
              
              <p className="text-lg leading-relaxed">
                Elgin came together with the intention of offering a new-age casual dining option within the emerging dining scene in Saigon. We want it to be a place where guests feel welcomed for any occasion, whether it be a casual weekday bite or a special celebratory dinner. Our approach is restaurant dining with a bar-style service – warm and fun, proper but never stuffy!
              </p>
            </div>
          </div>

          <div className="text-center mb-16">
            <Link href={reservationLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Make a Reservation
            </Link>
          </div>

          <section className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">
                <strong>about us</strong>
              </h2>
              
              <p className="text-lg leading-relaxed">
                Our menu is inspired by our collective experiences and showcases glimpses of who we are as a team. Walking the line of fun and technical we strive to offer new, imaginative dishes using fresh local produce. Our inventive flavor combinations always have a story to tell!
              </p>
              
              <p className="text-lg leading-relaxed">
                The vibrant flavors of the menu are met with a curated eclectic wine program. The goal is for guests to expand the boundaries of their wine appreciation by exploring lesser-known grapes, styles, and countries of the wine world. We believe that wine is made to be enjoyed with every sip!
              </p>
            </div>
            
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Chef preparing food at Elgin"
                fill
                className="object-cover"
              />
            </div>
          </section>
        </div>

        {/* Instagram Gallery Placeholder */}
        <section className="mt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[1, 2, 3, 4].map((i) => (
              <Link
                key={i}
                href="https://www.instagram.com/todaywithyou.vn/"
                target="_blank"
                rel="noopener noreferrer"
                className="aspect-square bg-gray-200 hover:bg-gray-300 transition-colors rounded-lg flex items-center justify-center"
              >
                <span className="text-gray-400 text-sm">Instagram</span>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  )
}