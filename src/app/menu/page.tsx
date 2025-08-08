import MenuTabs from '@/components/MenuTabs'
import { Instagram } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Menu - Elgin Restaurant & Wine Bar',
  description: 'Explore Elgin\'s menu featuring Asian-inspired sharing plates and natural wines. From small plates to big plates and sweets, plus an extensive wine selection.',
}

export default function MenuPage() {
  return (
    <div className="container-max section-padding py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-12 text-center">
          <strong>Our menus</strong>
        </h1>

        <MenuTabs />

        {/* Instagram Gallery Placeholder */}
        <section className="mt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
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
        </section>
      </div>
    </div>
  )
}