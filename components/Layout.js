import Encabezado from '@/components/Encabezado';
import PiePagina from '@/components/PiePagina';

export default function Layout({ children }) {
    return (
        <>
            <Encabezado />
            <main>{children}</main>
            <PiePagina />
        </>
    );
}