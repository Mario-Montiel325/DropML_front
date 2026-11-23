import { Inter } from 'next/font/google';
import Layout from '@/components/Layout';
import { SesionProvider } from '@/context/SesionContext';
import 'leaflet/dist/leaflet.css';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'] });

export default function App({ Component, pageProps }) {
  return (
    <>
      <style jsx global>{`
        html {
          font-family: ${inter.style.fontFamily};
        }
      `}</style>
      <SesionProvider>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </SesionProvider>
    </>
  );
}