# Revisión de seguridad: páginas del Front

Páginas revisadas: /simular y /admin (colonias, edición, nueva alcaldía, nueva colonia y cuentas).

| Punto de la hoja Seguridad | Qué se revisó | Resultado |
|---|---|---|
| XSS | Todo texto (nombres, mensajes de error, datos de la base) se muestra con JSX; no hay dangerouslySetInnerHTML, innerHTML ni eval | OK |
| Validar en el back | Las validaciones del formulario solo avisan rápido al usuario. El back repite todas (validarSimulacion, alcaldías, colonias, usuarios) | OK |
| Páginas de administración | Usan RutaProtegida soloAdmin, que solo evita mostrar la pantalla. La protección real está en el back (soloAdmin: 401 sin sesión, 403 si no es admin) | OK |
| Tipos de datos | Los números y los ids se mandan como número, no como texto | OK |
| Auto-desactivación | El botón de la propia cuenta sale deshabilitado y el back también lo rechaza | OK |
| Sesión vencida | api() cierra la sesión y manda a /login cuando el back responde 401 con token | OK |
| Secretos | El .env.local solo trae NEXT_PUBLIC_API_URL (dirección pública), y git lo ignora. No hay llaves en el código | OK |
| Errores | Se muestran los mensajes genéricos del back; no se imprimen detalles técnicos | OK |
| Token en sessionStorage | Se borra al cerrar la pestaña, pero un script malicioso podría leerlo, por eso importa no usar HTML sin escapar | Limitación conocida |
| Límite de peticiones | Las rutas públicas no tienen límite de uso | Limitación conocida, no está en el plan |