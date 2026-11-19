import Head from 'next/head';
import Encabezado from '@/components/Encabezado';

export default function Inicio() {
  return (
    <>
      <Head>
        <title>DropML · ¿El drenaje de tu colonia aguanta la lluvia?</title>
        <meta
          name="description"
          content="Simula hoy y a 5 y 10 años si el drenaje de tu colonia en Miguel Hidalgo puede desalojar el agua de lluvia."
        />
      </Head>
      <Encabezado />
      <main />
    </>
  );
}