import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import Layout from '@/components/Layout';

// Next descarga Inter al compilar y la sirve desde tu propio sitio (no depende de Google al abrir la página).
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'] });

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        ...igual que antes...
      </Head>
      <Hero />
      <ComoFunciona />
      <Factores />
      <NivelesRiesgo />
      <CuentaOpcional />
    </>
  );
}