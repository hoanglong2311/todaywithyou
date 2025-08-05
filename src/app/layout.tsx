import type { Metadata } from 'next'
import Layout from '@/components/Layout'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'Elgin - Restaurant & Wine Bar',
  description: 'Elgin is a casual dining restaurant and wine bar located in the heart of District 1, Ho Chi Minh City, Vietnam. We offer Asian-inspired sharing plates paired with a curated wine program featuring fresh and fun sips.',
  keywords: 'restaurant, wine bar, Ho Chi Minh City, Asian cuisine, sharing plates, natural wines',
  authors: [{ name: 'Elgin Restaurant' }],
  creator: 'Elgin Restaurant',
  publisher: 'Elgin Restaurant',
  openGraph: {
    title: 'Elgin - Restaurant & Wine Bar',
    description: 'Asian-inspired sharing plates paired with a curated wine program in Ho Chi Minh City',
    url: 'https://www.elginsgn.com',
    siteName: 'Elgin Restaurant',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Elgin - Restaurant & Wine Bar',
    description: 'Asian-inspired sharing plates paired with a curated wine program in Ho Chi Minh City',
    images: ['https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  )
}