import Image from 'next/image'
import Link from 'next/link'
import { events } from '@/data/events'
import EventCard from '@/components/EventCard'
import { reservationLink } from '@/data/navigation'

export default function HomePage() {
  const featuredEvents = events.slice(0, 6)

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Elgin restaurant interior with food"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-brand text-6xl md:text-8xl mb-4 text-white">
              elgin
            </h1>
          </div>
        </div>
      </section>

      <div className="container-max section-padding">
        {/* Welcome Section */}
        <section className="py-16 text-center">
          <h2 className="text-4xl font-bold mb-6">
            <strong>Welcome to elgin</strong>
          </h2>
          
          <div className="max-w-4xl mx-auto space-y-6 text-lg leading-relaxed">
            <p>
              Elgin is a casual dining restaurant and wine bar located in the heart of District 1, Ho Chi Minh City, Vietnam.
            </p>
            
            <p>
              We offer Asian-inspired sharing plates paired with a curated wine program featuring fresh and fun sips.
            </p>
            
            <p className="mb-8">
              At our core, the team is all about delivering memorable dining experiences and creating genuine connections with our guests.
              <br />
              <strong>DINNER</strong> | Monday-Saturday 6pm-late, Sunday 5pm-9pm
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <p>
              <Link 
                href="https://g.co/kgs/CvmdG27"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-green transition-colors"
              >
                📍 27 Mac Dinh Chi, Dakao Ward, Ho Chi Minh City
              </Link>
            </p>
            <p className="space-x-4">
              <Link 
                href="mailto:eat@elginsgn.com"
                className="hover:text-primary-green transition-colors"
              >
                ✉️ eat@elginsgn.com
              </Link>
              <Link 
                href="tel:02835352957"
                className="hover:text-primary-green transition-colors"
              >
                📞 028 3535 2957
              </Link>
            </p>
          </div>

          <Link href={reservationLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Make a Reservation
          </Link>
        </section>

        {/* Sharing Plates Section */}
        <section className="py-16 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Sharing plates at Elgin"
              fill
              className="object-cover"
            />
          </div>
          
          <div>
            <h2 className="text-4xl font-bold mb-6">
              <strong>Sharing plates</strong>
            </h2>
            
            <div className="space-y-4 text-lg leading-relaxed mb-8">
              <p>
                Our menu reflects our team&#39;s appreciation for global flavors and the warmth of a shared meal.
              </p>
              
              <p>
                Our chefs take great pride in preparing every dish with care, focusing on high-quality local ingredients paired with some of the world&#39;s best produce.
              </p>
            </div>

            <Link href="/menu" className="btn-outline">
              See Our Dinner Menu
            </Link>
          </div>
        </section>

        {/* Natural Wines Section */}
        <section className="py-16 grid md:grid-cols-2 gap-12 items-center">
          <div className="md:order-2">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Natural wines at Elgin"
                fill
                className="object-cover"
              />
            </div>
          </div>
          
          <div className="md:order-1">
            <h2 className="text-4xl font-bold mb-6">
              <strong>Natural wines</strong>
            </h2>
            
            <div className="space-y-4 text-lg leading-relaxed mb-8">
              <p>
                Our wine program is curated to celebrate the diversity of grapes, styles, and countries of the wine world.
              </p>
              
              <p>
                We strive to showcase quality-driven wines from producers who have put lots of love into their practice.
              </p>
              
              <p>
                Most importantly, we believe that drinking wine should be easygoing and fun!
              </p>
            </div>

            <Link href="/menu" className="btn-outline">
              See Our Wine Menu
            </Link>
          </div>
        </section>

        {/* Press Section */}
        <section className="py-16 text-center">
          <h2 className="text-4xl font-bold mb-12">
            <Link href="/press" className="hover:text-primary-green transition-colors">
              <strong>In the Press</strong>
            </Link>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/press" className="block group">
              <div className="mb-4">
                <h3 className="font-bold text-lg group-hover:text-primary-green transition-colors">
                  Michelin Guide Vietnam
                </h3>
                <p className="text-gray-600">Michelin Guide 2023 and 2024</p>
              </div>
            </Link>
            
            <Link href="/press" className="block group">
              <div className="mb-4">
                <h3 className="font-bold text-lg group-hover:text-primary-green transition-colors">
                  Travel and Leisure Taste Makers
                </h3>
                <p className="text-gray-600">T+L Taste Makers 25 Best Restaurants in Vietnam</p>
              </div>
            </Link>
            
            <Link href="/press" className="block group">
              <div className="mb-4">
                <h3 className="font-bold text-lg group-hover:text-primary-green transition-colors">
                  Jovel Chan Blog
                </h3>
                <p className="text-gray-600">My top 25 restaurants in Ho Chi Minh City</p>
              </div>
            </Link>
          </div>
        </section>

        {/* Events Preview */}
        <section className="py-16">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold">
              <Link href="/events" className="hover:text-primary-green transition-colors">
                <strong>NEWS/EVENTS</strong>
              </Link>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}