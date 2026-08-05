# Anfivid — Landing “Próximamente”

Landing page independiente construida con Next.js, TypeScript y Tailwind CSS.
No importa código, variables ni recursos del proyecto contenedor, por lo que la
carpeta puede moverse y desplegarse por sí sola.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Validaciones

```bash
npm run lint
npm run typecheck
npm run build
```

## Despliegue en Vercel

Importa esta carpeta como un proyecto Next.js independiente. Vercel detectará
automáticamente el framework y utilizará `npm run build`.

La variable opcional `NEXT_PUBLIC_SITE_URL` permite fijar el dominio canónico
antes de que Vercel asigne el dominio de producción. Debe incluir el protocolo,
por ejemplo `https://anfivid.example`.

## Personalización

El contenido principal está en `src/app/page.tsx`, los estilos en
`src/app/globals.css` y la metadata en `src/app/layout.tsx`.

# anfivid-landing-aws
