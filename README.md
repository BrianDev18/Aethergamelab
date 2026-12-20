# Aether Game Lab

Landing + portal de comunidad para **Aether Game Lab**: documentación, foro, showcase y biblioteca de proyectos para SA-MP, MTA:SA, Discord bots, Roblox y cualquier stack.

## Incluye

- Home editorial responsive para desktop y Android.
- Navegación por secciones: documentación, foro, showcase y recursos.
- Foro interactivo con filtros, búsqueda, detalle de hilo y respuestas.
- Crear hilos y publicar recursos desde modales.
- Drag & drop de archivos con validación de límite de **20 GB por archivo**.
- Login/register visual con Google, Discord y email.
- Persistencia local de sesión, hilos y recursos con `localStorage` para poder probar el flujo sin backend.
- Diseño con estados hover, focus, empty states, toasts y layout mobile-first.

## Desarrollo local

```bash
npm install
npm run dev
```

El proyecto usa Vite + React. Para producción:

```bash
npm run build
npm run preview
```

## Siguiente paso para producción

La interfaz deja definidos los puntos de integración para una aplicación completa. Para habilitar cuentas y archivos reales se recomienda conectar:

1. **Auth.js / Clerk / Supabase Auth** con proveedores Google y Discord.
2. **Postgres/Supabase** para usuarios, categorías, hilos, respuestas, reacciones y reputación.
3. **R2, S3 o Supabase Storage** con URLs prefirmadas y subida multipart/resumable para archivos grandes de hasta 20 GB. Vercel no debe recibir el archivo pesado directamente.
4. Moderación, antivirus, rate limiting, licencias y procesamiento de previews en un worker separado.

La demo local no finge subir el binario ni crear OAuth real: guarda los metadatos en el navegador y muestra el flujo listo para conectar con esos servicios.
