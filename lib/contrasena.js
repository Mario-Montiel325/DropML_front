const REQUISITOS = [
    [/\p{Ll}/u, 'una minúscula'],
    [/\p{Lu}/u, 'una mayúscula'],
    [/\d/, 'un número'],
    [/[^\p{L}\d\s]/u, 'un carácter especial'],
];

export function revisarContrasena(texto) {
    if (texto.length < 8) return 'La contraseña debe tener al menos 8 caracteres';
    const faltan = REQUISITOS.filter(([regla]) => !regla.test(texto)).map(([, nombre]) => nombre);
    return faltan.length > 0 ? `La contraseña necesita ${faltan.join(', ')}` : '';
}
