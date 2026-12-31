import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Essential Water: app de gestion desplegada como proyecto aparte.
      // Se sirve bajo fluxaon.com/essentialwater sin exponer la URL de Vercel.
      {
        source: "/essentialwater",
        destination: "https://essential-water-app.vercel.app/",
      },
      {
        source: "/essentialwater/:path*",
        destination: "https://essential-water-app.vercel.app/:path*",
      },
      // Lavanderia Essential: ordenes, botellones y resultados de la lavanderia.
      // Pagina estatica con login en public/lavanderia-essential, sin datos: todo se
      // pide a Supabase (tablas lav_, con permisos propios) despues de entrar.
      {
        source: "/lavanderia-essential",
        destination: "/lavanderia-essential/index.html",
      },
      // Organigrama de HIVIMAR Industrial: mismo patron, proyecto aparte.
      // Las herramientas de cada cliente cuelgan de su propio prefijo, para que
      // luego quepan /hivimar/desempeno y /hivimar/descriptivos sin rehacer esto.
      {
        source: "/hivimar/organigrama",
        destination: "https://organigrama-hivimar.vercel.app/",
      },
      {
        source: "/hivimar/organigrama/:path*",
        destination: "https://organigrama-hivimar.vercel.app/:path*",
      },
      // SinkroFlow (portal Marketing <-> Industria de HIVIMAR). Es una app Next.js con
      // basePath /hivimar/marketing-industria, por eso el destino conserva la ruta:
      // asi tambien resuelven sus archivos /_next bajo el mismo prefijo.
      {
        source: "/hivimar/marketing-industria",
        destination: "https://sinkroflow.vercel.app/hivimar/marketing-industria",
      },
      {
        source: "/hivimar/marketing-industria/:path*",
        destination: "https://sinkroflow.vercel.app/hivimar/marketing-industria/:path*",
      },
      // SkillTrack (evaluacion de desempeno de HIVIMAR). App Next.js con basePath
      // /hivimar/skilltrack: igual que SinkroFlow, el destino conserva la ruta.
      {
        source: "/hivimar/skilltrack",
        destination: "https://skilltrack-lime.vercel.app/hivimar/skilltrack",
      },
      {
        source: "/hivimar/skilltrack/:path*",
        destination: "https://skilltrack-lime.vercel.app/hivimar/skilltrack/:path*",
      },
      // HIVITECH (ordenes del Centro de Servicios de HIVIMAR). App Vite con base
      // /hivimar/hivitech: igual que SkillTrack, el destino conserva la ruta.
      {
        source: "/hivimar/hivitech",
        destination: "https://hivitech.vercel.app/hivimar/hivitech",
      },
      {
        source: "/hivimar/hivitech/:path*",
        destination: "https://hivitech.vercel.app/hivimar/hivitech/:path*",
      },
      // Tableros de HIVIMAR (director, supervisores, convenios y vendedores). Una sola
      // pagina con login, sin datos: cada tablero se pide a Supabase despues de entrar.
      {
        source: "/hivimar/tableros",
        destination: "/hivimar-tableros/index.html",
      },
      {
        source: "/hivimar/tableros/:path*",
        destination: "/hivimar-tableros/index.html",
      },
      // Demo de tablero gerencial financiero (empresa ficticia de gases industriales).
      // Pagina estatica autocontenida, proyecto aparte en Vercel.
      {
        source: "/demotablerogerencial",
        destination: "https://demo-tablero-gerencial.vercel.app/",
      },
      {
        source: "/demotablerogerencial/:path*",
        destination: "https://demo-tablero-gerencial.vercel.app/:path*",
      },
      // WorkScope (levantamiento y analisis de actividades por cargo, multicliente).
      // App Next.js con basePath /workscope: el destino conserva la ruta.
      {
        source: "/workscope",
        destination: "https://workscope-beta.vercel.app/workscope",
      },
      {
        source: "/workscope/:path*",
        destination: "https://workscope-beta.vercel.app/workscope/:path*",
      },
      // Tablero comercial de Grupo BEL (London Consulting Group). App
      // Next.js con basePath /londoncg/bel/comercial: igual que WorkScope
      // y SkillTrack, el destino conserva la ruta para que sus archivos
      // /_next resuelvan bajo el mismo prefijo.
      {
        source: "/londoncg/bel/comercial",
        destination: "https://bel-comercial.vercel.app/londoncg/bel/comercial",
      },
      {
        source: "/londoncg/bel/comercial/:path*",
        destination: "https://bel-comercial.vercel.app/londoncg/bel/comercial/:path*",
      },
      // Finanzas personales (gastos e ingresos). App Next.js con basePath
      // /finanzas: el destino conserva la ruta. Esta regla se habia publicado
      // desde una copia local sin guardarse en el repositorio; queda aqui.
      {
        source: "/finanzas",
        destination: "https://finanzas-lyart-theta.vercel.app/finanzas",
      },
      {
        source: "/finanzas/:path*",
        destination: "https://finanzas-lyart-theta.vercel.app/finanzas/:path*",
      },
      // Nomina en divisas de Grupo BEL (GTH). App Next.js con basePath
      // /londoncg/bel/nomina-gth, proyecto y base de datos aparte del tablero
      // comercial: el destino conserva la ruta igual que los anteriores.
      {
        source: "/londoncg/bel/nomina-gth",
        destination: "https://grupobel-nomina-gth.vercel.app/londoncg/bel/nomina-gth",
      },
      {
        source: "/londoncg/bel/nomina-gth/:path*",
        destination: "https://grupobel-nomina-gth.vercel.app/londoncg/bel/nomina-gth/:path*",
      },
      // Estructura organizacional de Grupo BEL (organigrama con versiones).
      // App Next.js con basePath /londoncg/grupobel/estructura, proyecto y base
      // de datos propios (Supabase "grupobel"): el destino conserva la ruta.
      {
        source: "/londoncg/grupobel/estructura",
        destination: "https://grupobel-estructura.vercel.app/londoncg/grupobel/estructura",
      },
      {
        source: "/londoncg/grupobel/estructura/:path*",
        destination: "https://grupobel-estructura.vercel.app/londoncg/grupobel/estructura/:path*",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/lavanderia-essential/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Cache-Control", value: "no-cache" },
        ],
      },
      {
        // Sin esto el celular no acepta la app en la ruta sin barra final.
        source: "/lavanderia-essential/sw.js",
        headers: [{ key: "Service-Worker-Allowed", value: "/lavanderia-essential" }],
      },
    ];
  },
  async redirects() {
    return [
      // Direccion anterior, por si alguien alcanzo a guardarla. Temporal (307)
      // a proposito: un redireccion permanente se queda cacheada en el navegador
      // y costaria revertirla.
      {
        source: "/orghivimarindustria",
        destination: "/hivimar/organigrama",
        permanent: false,
      },
      {
        source: "/orghivimarindustria/:path*",
        destination: "/hivimar/organigrama/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
