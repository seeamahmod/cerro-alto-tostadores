import type { LegalPage as Page } from "../data/legal";

export const LegalPage = ({ page }: { page: Page }) => (
  <>
    <section className="on-dark head-y bg-ink pb-12 lg:pb-16">
      <div className="wrap flex flex-col gap-6">
        <h1 className="title-xl">{page.title}</h1>
        <p className="lead max-w-150 text-muted">{page.intro}</p>
      </div>
    </section>
    <div className="on-cream py-12 lg:py-20">
      <div className="wrap">
        <p className="pb-8 text-[14px] text-muted">Last updated {page.updated}</p>
        {page.sections.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="grid gap-x-24 gap-y-4 border-t border-line py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:py-10">
            <h2 id={`${s.id}-title`} className="title-sm">{s.title}</h2>
            <div className="flex max-w-170 flex-col gap-4 text-[17px] leading-[1.65]">{s.text.map((t) => <p key={t}>{t}</p>)}</div>
          </section>
        ))}
      </div>
    </div>
  </>
);
