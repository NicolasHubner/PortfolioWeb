import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { Inter, JetBrains_Mono } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className={`app ${inter.variable} ${mono.variable}`}>
      <Component {...pageProps} />
    </div>
  )
}
