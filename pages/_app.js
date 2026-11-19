import { Inter } from 'next/font/google';
import '@/styles/globals.css';

// Next descarga Inter al compilar y la sirve desde tu propio sitio (no depende de Google al abrir la página).
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'] });

export default function App({ Component, pageProps }) {
  return (
    <>
      <style jsx global>{`
        html {
          font-family: ${inter.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}