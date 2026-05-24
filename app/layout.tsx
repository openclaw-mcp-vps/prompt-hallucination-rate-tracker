import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Prompt Hallucination Rate Tracker",
  description: "Track hallucination rates across AI prompts. Monitor factual accuracy and analytics for your AI prompt templates."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c9dd7177-13e2-4953-bc61-4ac54f3e25ca"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
