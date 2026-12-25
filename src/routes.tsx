import { use, type ComponentType } from "react";
import { matchPath } from "react-router-dom";

type PageRoute = { path: string; load: () => Promise<{ default: ComponentType }> };

export const routes: PageRoute[] = [
  { path: "/", load: () => import("./pages/Home") },
  { path: "/coffees", load: () => import("./pages/Coffees") },
  { path: "/coffees/:slug", load: () => import("./pages/CoffeeDetail") },
  { path: "/taste-quiz", load: () => import("./pages/TasteQuiz") },
  { path: "/bag", load: () => import("./pages/Bag") },
  { path: "/origins", load: () => import("./pages/Origins") },
  { path: "/origins/:region", load: () => import("./pages/RegionPage") },
  { path: "/producers", load: () => import("./pages/ProducersPage") },
  { path: "/producers/:slug", load: () => import("./pages/ProducerDetail") },
  { path: "/sourcing-report", load: () => import("./pages/SourcingReport") },
  { path: "/wholesale", load: () => import("./pages/WholesalePage") },
  { path: "/visit", load: () => import("./pages/VisitPage") },
  { path: "/coffee-club", load: () => import("./pages/CoffeeClub") },
  { path: "/brewing-gear", load: () => import("./pages/BrewingGear") },
  { path: "/gift-cards", load: () => import("./pages/GiftCards") },
  { path: "/about", load: () => import("./pages/AboutPage") },
  { path: "/journal", load: () => import("./pages/Journal") },
  { path: "/journal/:slug", load: () => import("./pages/JournalArticle") },
  { path: "/careers", load: () => import("./pages/Careers") },
  { path: "/faq", load: () => import("./pages/FaqPage") },
  { path: "/contact", load: () => import("./pages/Contact") },
  { path: "/privacy", load: () => import("./pages/Privacy") },
  { path: "/terms", load: () => import("./pages/Terms") },
  { path: "/shipping-and-returns", load: () => import("./pages/Shipping") },
  { path: "*", load: () => import("./pages/NotFound") },
];

const ready = new Map<string, ComponentType>();
const pending = new Map<string, Promise<ComponentType>>();

function load(route: PageRoute) {
  let promise = pending.get(route.path);
  if (!promise) {
    promise = route.load().then((module) => {
      ready.set(route.path, module.default);
      return module.default;
    });
    pending.set(route.path, promise);
  }
  return promise;
}

/** Loads the code of one page before hydration, so the first render matches the server HTML. */
export const preloadPath = (pathname: string) => load(routes.find((r) => matchPath(r.path, pathname)) ?? routes[routes.length - 1]);

/** Used by the build, which renders every page. */
export const preloadAll = () => Promise.all(routes.map(load));

/** Suspends while the code loads. The boundary sits around the whole app, so the old page stays until the new one is ready. */
export function RoutePage({ route }: { route: PageRoute }) {
  const Page = ready.get(route.path) ?? use(load(route));
  return <Page />;
}
