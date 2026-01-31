import { ThemeProvider } from '@/components/providers/ThemeProvider'
import './globals.css'
import Header from "@/components/layout/Header"
import { ToggleTheme } from '@/components/common/ThemeToggle'
 
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex items-center">
            <div className="ml-auto p-4">
              <ToggleTheme />
            </div>
          </div>
          <div className="mx-auto w-full max-w-screen-2xl px-4 md:px-6 py-4">
            <Header></Header>
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}