import '@/styles/globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: 'A H M Fazle Rabbi (Bijoy) — Full-Stack Developer',
  description:
    'Portfolio of Bijoy — Python (Django) & Modern Frontend Developer from Chattogram, Bangladesh. Building scalable web applications with passion and precision.',
  keywords: ['Django', 'Next.js', 'Python', 'Web Developer', 'Bangladesh', 'Full-Stack'],
  authors: [{ name: 'A H M Fazle Rabbi (Bijoy)' }],
  openGraph: {
    title: 'A H M Fazle Rabbi (Bijoy) — Full-Stack Developer',
    description: 'Python/Django & Next.js Developer Portfolio',
    type: 'website',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#050b14',
              color: '#e2f0ff',
              border: '1px solid rgba(6, 182, 212, 0.3)',
              fontFamily: 'DM Sans, sans-serif',
            },
            success: {
              iconTheme: { primary: '#06b6d4', secondary: '#020408' },
            },
            error: {
              iconTheme: { primary: '#f43f5e', secondary: '#020408' },
            },
          }}
        />
      </body>
    </html>
  );
}
