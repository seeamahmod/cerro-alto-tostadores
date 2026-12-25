# Cerro Alto Tostadores

Website for Cerro Alto, a concept coffee roastery in Medellín, Colombia, built from the Cerro Alto Figma design. Cerro Alto is not a real shop and nothing can be ordered.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP (ScrollTrigger) · Lenis smooth scroll · React Router · Nucleo icons

## Motion

- Altitude: a marker climbs a ridge line above the origins section, and on the origins page a needle rises between 1,200 and 2,300 m as the regions scroll by
- Morning mist lifts off the hero photo in three slow layers
- The harvest calendar ripens month by month, from green to cherry red to terracotta
- The same ridge marks the altitude of each farm, the steps of the taste quiz and the way to free delivery
- Photos drift at the speeds in the Figma layer names, and the process words run in a marquee
- When `prefers-reduced-motion` is set, all of this is turned off

## Pages

`/` · `/coffees` · `/coffees/:slug` · `/taste-quiz` · `/bag` · `/origins` · `/origins/:region` · `/producers` · `/producers/:slug` · `/sourcing-report` · `/wholesale` · `/visit` · `/coffee-club` · `/brewing-gear` · `/gift-cards` · `/about` · `/journal` · `/journal/:slug` · `/careers` · `/faq` · `/contact` · `/privacy` · `/terms` · `/shipping-and-returns`

Every page is pre-rendered to static HTML. The bag lives in the browser's local storage, the order stops at a summary, and forms are demos: nothing is sent.

## Scripts

```bash
npm install
npm run dev                          # http://localhost:4311
npm run build                        # type check, build and pre-render into dist
npm run prepare:images -- <folder>   # original photos to WebP in src/assets/img
```

## License

MIT © 2026 Seeam Ahmod
