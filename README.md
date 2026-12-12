This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## CV para SAAR

Inicia el servidor con `npm run dev -- --hostname 127.0.0.1` y abre [la vista previa del CV](http://127.0.0.1:3000/cv/saar). La página permite abrir y descargar el PDF en tamaño carta.

Edita `lib/cv-saar.ts` para actualizar el contenido. En desarrollo, los botones del portafolio y de `/cv/saar` generan el PDF desde la misma página con los estilos de impresión en tamaño Carta. Se usa Chrome local mediante Playwright. Para usar Edge, configura `CV_BROWSER=msedge`.

Antes de publicar cambios al CV, ejecuta `npm run cv:pdf` con el servidor de desarrollo activo y guarda el PDF actualizado en Git. Producción sirve esa copia desde `public/documentos/` sin ejecutar un navegador. Si usas otro puerto, configura `PORT` en ambos comandos.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
