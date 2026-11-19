import Head from 'next/head';
import Encabezado from '@/components/Encabezado';
import Hero from '@/components/Hero';
import ComoFunciona from '@/components/ComoFunciona';
import Factores from '@/components/Factores';
import NivelesRiesgo from '@/components/NivelesRiesgo';
import CuentaOpcional from '@/components/CuentaOpcional';
import PiePagina from '@/components/PiePagina';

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
      <main>
        <Hero />
        <ComoFunciona />
        <Factores />
        <NivelesRiesgo />
        <CuentaOpcional />
      </main>
      <PiePagina />
    </>
  );
}