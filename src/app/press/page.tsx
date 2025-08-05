import Image from 'next/image'

export const metadata = {
  title: 'Press & Awards - Elgin Restaurant & Wine Bar',
  description: 'Elgin has been recognized by Michelin Guide Vietnam, Travel + Leisure, and top food critics for our exceptional dining experience.',
}

export default function PressPage() {
  const pressItems = [
    {
      id: 1,
      title: 'Michelin Guide Vietnam',
      subtitle: 'Michelin Guide 2023 and 2024',
      description: 'Elgin has been featured in the prestigious Michelin Guide Vietnam for two consecutive years, recognizing our commitment to exceptional cuisine and service.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2,
      title: 'Travel and Leisure Taste Makers',
      subtitle: 'T+L Taste Makers 25 Best Restaurants in Vietnam',
      description: 'Featured as one of the top 25 restaurants in Vietnam by Travel + Leisure\'s prestigious Taste Makers list.',
      image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3,
      title: 'Jovel Chan Blog',
      subtitle: 'My top 25 restaurants in Ho Chi Minh City',
      description: 'Recognized by renowned food critic Jovel Chan as one of the top dining destinations in Ho Chi Minh City.',
      image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ]

  return (
    <div className="container-max section-padding py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-12 text-center">
          <strong>In the Press</strong>
        </h1>

        <div className="space-y-16">
          {pressItems.map((item, index) => (
            <article key={item.id} className={`grid md:grid-cols-2 gap-12 items-center ${
              index % 2 === 1 ? 'md:grid-flow-col-dense' : ''
            }`}>
              <div className={`relative aspect-[4/3] rounded-lg overflow-hidden ${
                index % 2 === 1 ? 'md:col-start-2' : ''
              }`}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              
              <div className={index % 2 === 1 ? 'md:col-start-1' : ''}>
                <h2 className="text-3xl font-bold mb-4">{item.title}</h2>
                <h3 className="text-xl text-primary-green font-semibold mb-4">{item.subtitle}</h3>
                <p className="text-lg leading-relaxed text-gray-700">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Awards Section */}
        <section className="mt-20 text-center">
          <h2 className="text-4xl font-bold mb-12">Recognition & Awards</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="text-xl font-bold mb-2">Michelin Guide</h3>
              <p className="text-gray-600">Featured 2023 & 2024</p>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="text-xl font-bold mb-2">Travel + Leisure</h3>
              <p className="text-gray-600">Top 25 Restaurants Vietnam</p>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="text-xl font-bold mb-2">Food Critics</h3>
              <p className="text-gray-600">Top HCMC Destination</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}