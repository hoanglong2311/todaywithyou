import Link from 'next/link'
import Image from 'next/image'
import { Event } from '@/types'

interface EventCardProps {
  event: Event
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <article className="group">
      <Link href={`/events/${event.slug}`} className="block">
        <div className="relative aspect-[4/3] mb-4 overflow-hidden rounded-lg">
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        
        <time className="text-sm text-gray-600 block mb-2">
          {event.date}
        </time>
        
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary-green transition-colors">
          {event.title}
        </h3>
        
        <p className="text-gray-700 mb-3">
          {event.description}
        </p>
        
        <span className="text-sm font-medium uppercase tracking-wider text-primary-green">
          Read More →
        </span>
      </Link>
    </article>
  )
}