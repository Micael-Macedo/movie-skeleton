import Link from "next/link";
import "./globals.css";
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
<html lang='en'>
      <body className={inter.className}>
        <header className='py-8'>
          <nav className='container'>
            <ul className='flex space-x-6'>
              <li>
                <Link href='/'>Home</Link>
              </li>
              <li>
                <Link href='/movies'>Movies</Link>
              </li>
            </ul>
          </nav>
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
}
