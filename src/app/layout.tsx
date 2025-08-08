import { Provider } from "@/components/ui/provider"

export default function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props
  return (
    <html suppressHydrationWarning>
      <body>
        <Provider>
          <main style={{ margin: '100px', padding: '1rem' }}>
            {children}
          </main>
          <footer style={{ textAlign: 'center', padding: '2rem', fontSize: '0.9rem' }}>
            © 2025 Sophia Ngo · Built with NextJS, Chakra UI and ChatGPT
          </footer>
        </Provider>
      </body>
    </html>
  )
}