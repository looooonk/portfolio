import type { ReactNode } from 'react'
import { Analytics } from '@vercel/analytics/next'
import '../styles/globals.css'

export const metadata = {
    title: 'Taehoon Hwang',
    description: 'Portfolio of Taehoon Hwang',
}

// Runs before hydration so the correct theme paints on first load.
const themeScript = `
(() => {
  const theme = localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className="dark" style={{ colorScheme: 'dark' }} suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body>
                {children}
                <Analytics />
            </body>
        </html>
    );
}
