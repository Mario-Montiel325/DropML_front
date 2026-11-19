import Link from 'next/link';
import EncabezadoSeccion from '@/components/EncabezadoSeccion';
import estilos from '@/styles/Landing.module.css';

const PLANES = [
    {
        nombre: 'Como invitado',
        descripcion: 'Para revisar tu colonia rápido, sin dar ningún dato personal.',
        puntos: [
            { incluido: true, texto: 'Simula sin registrarte' },
            { incluido: true, texto: 'Ve la gráfica, la tabla y el reporte en pantalla' },
            { incluido: false, texto: 'Tus resultados solo se muestran una vez' },
            { incluido: false, texto: 'Sin historial ni reporte en PDF' },
        ],
        boton: { texto: 'Simular ahora', href: '/simular', clase: 'boton boton-secundario' },
        destacado: false,
    },
    {
        nombre: 'Con cuenta',
        descripcion: 'Para dar seguimiento a tu zona y compartir el reporte.',
        puntos: [
            { incluido: true, texto: 'Todo lo que hace el invitado' },
            { incluido: true, texto: 'Guarda tu historial de simulaciones' },
            { incluido: true, texto: 'Exporta el reporte en PDF' },
            { incluido: true, texto: 'Consulta y edita tu perfil' },
        ],
        boton: { texto: 'Crear cuenta', href: '/registro', clase: 'boton' },
        destacado: true,
    },
];

function Icono({ incluido }) {
    return (
        <svg
            className={incluido ? estilos.iconoSi : estilos.iconoNo}
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            role="img"
            aria-label={incluido ? 'Incluido' : 'No incluido'}
        >
            {incluido ? <path d="M20 6 9 17l-5-5" /> : <path d="M18 6 6 18M6 6l12 12" />}
        </svg>
    );
}

export default function CuentaOpcional() {
    return (
        <section id="cuenta" className={estilos.seccion}>
            <div className={`panel-vidrio ${estilos.panel}`}>
                <EncabezadoSeccion etiqueta="La cuenta es opcional" titulo="Simula sin cuenta, guarda con cuenta" />

                <div className={estilos.planes}>
                    {PLANES.map((plan) => (
                        <article
                            key={plan.nombre}
                            className={`tarjeta ${estilos.plan} ${plan.destacado ? estilos.planDestacado : ''}`}
                        >
                            <h3 className={estilos.planTitulo}>{plan.nombre}</h3>
                            <p className={estilos.planDescripcion}>{plan.descripcion}</p>
                            <ul className={estilos.puntos}>
                                {plan.puntos.map((punto) => (
                                    <li key={punto.texto} className={estilos.punto}>
                                        <Icono incluido={punto.incluido} />
                                        {punto.texto}
                                    </li>
                                ))}
                            </ul>
                            <Link href={plan.boton.href} className={plan.boton.clase}>
                                {plan.boton.texto}
                            </Link>
                        </article>
                    ))}
                </div>

                <p className={estilos.aviso}>
                    <strong>Recuerda</strong>
                    El resultado es una estimación informativa. No sustituye un estudio hidráulico oficial de SACMEX.
                </p>
            </div>
        </section>
    );
}