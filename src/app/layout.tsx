import React from 'react'
import './globals.css'

export const metadata = {
  title: 'Bukit | Trusted Part-Time Cleaners',
  description: 'Connect with reliable cleaners for your home or business.',
}

export default function RootLayout({ children } : {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}

