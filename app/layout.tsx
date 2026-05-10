import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MeetScore — Team Meeting Efficiency Scorer',
  description: 'Score meeting efficiency and suggest improvements. Analyze calendar patterns, participant engagement, and outcomes to boost team productivity.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c5c4985e-95fd-4f60-8807-7fd3830b96c7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
