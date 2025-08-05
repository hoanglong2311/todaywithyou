import { events } from '@/data/events'
import EventCard from '@/components/EventCard'

export const metadata = {
  title: 'Events - Elgin Restaurant & Wine Bar',
  description: 'Stay updated with Elgin\'s upcoming events, special dinners, wine tastings, and celebrations in Ho Chi Minh City.',
}

export default function EventsPage() {
  return (
    <div className="container-max section-padding py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-12 text-center">
          <strong>Events</strong>
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {events.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">
              No events currently scheduled. Check back soon for updates!
            </p>
          </div>
        )}
      </div>
    </div>
  )
}