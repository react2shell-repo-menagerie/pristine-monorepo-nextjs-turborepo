import './globals.css'

export const metadata = {
  title: 'CVE-2025-66478 Test App (Turborepo docs)',
  description: 'Test application for Turborepo monorepo',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
