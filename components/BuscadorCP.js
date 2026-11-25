import { useRef, useState } from 'react';
import { api } from '@/lib/api';

const MENSAJE_INICIAL = 'Escribe tus 5 dígitos y elegimos tu alcaldía y colonia.';

export default function BuscadorCP({ onEncontrado }) {
  const [cp, setCp] = useState('');
  const [mensaje, setMensaje] = useState({ tipo: 'ayuda', texto: MENSAJE_INICIAL });
  const ultimoCp = useRef('');

  async function cambiar(evento) {
    const limpio = evento.target.value.replace(/\D/g, '').slice(0, 5);
    setCp(limpio);
    ultimoCp.current = limpio;

    if (limpio.length < 5) {
      setMensaje({ tipo: 'ayuda', texto: MENSAJE_INICIAL });
      return;
    }

    setMensaje({ tipo: 'ayuda', texto: 'Buscando…' });
    try {
      const colonias = await api(`/api/colonias?cp=${limpio}`);
      if (ultimoCp.current !== limpio) return;

      if (colonias.length === 0) {
        setMensaje({ tipo: 'error', texto: 'Ese código postal no está en las alcaldías disponibles. Elige tu alcaldía en el mapa.' });
        return;
      }

      const texto = colonias.length === 1
        ? `${colonias[0].nombre}, ${colonias[0].alcaldia}`
        : `Tu código postal tiene ${colonias.length} colonias: ${colonias.map((c) => c.nombre).join(', ')}. Elige la tuya.`;
      setMensaje({ tipo: 'ayuda', texto });
      onEncontrado(colonias);
    } catch (error) {
      if (ultimoCp.current === limpio) setMensaje({ tipo: 'error', texto: error.message });
    }
  }

  return (
    <div className="campo">
      <label htmlFor="codigo-postal">¿Sabes tu código postal?</label>
      <input
        id="codigo-postal"
        type="text"
        inputMode="numeric"
        autoComplete="postal-code"
        maxLength={5}
        placeholder="11560"
        value={cp}
        onChange={cambiar}
        aria-describedby="codigo-postal-mensaje"
        aria-invalid={mensaje.tipo === 'error'}
      />
      <p id="codigo-postal-mensaje" className={mensaje.tipo === 'error' ? 'error' : 'texto-suave'} aria-live="polite">
        {mensaje.texto}
      </p>
    </div>
  );
}
