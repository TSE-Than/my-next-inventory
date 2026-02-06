import type { Metadata } from "next"

import { Noto_Sans_Thai } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"


const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-thai",
}

)

export const metadata: Metadata = {
  title: "Next Inventory",
  description: "Inventory Management System",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body className={notoSansThai.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}