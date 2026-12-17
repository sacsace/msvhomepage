import Link from "next/link";
import { getAdminUiLocale } from "@/lib/admin-ui-locale";
import { adminDashboardData } from "@/lib/admin-ui-strings";
import { ADMIN_PAGE_LEAD_CLASS } from "@/lib/admin-page-layout";

export default async function AdminHomePage() {
  const uiLocale = await getAdminUiLocale();
  const data = adminDashboardData(uiLocale);

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-slate-950">{data.title}</h1>
      <p className={ADMIN_PAGE_LEAD_CLASS}>{data.lead}</p>

      <div className="mt-8 space-y-5">
        {data.sections.map((section) => (
          <section key={section.id} aria-labelledby={`admin-dash-${section.id}`} className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <h2
              id={`admin-dash-${section.id}`}
              className="text-sm font-semibold text-slate-900"
            >
              {section.heading}
            </h2>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
              {section.cards.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="group relative block h-full rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3 pr-9 text-sm transition hover:border-slate-400 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-msv-navy"
                  >
                    <span className="font-semibold text-slate-900">{c.title}</span>
                    <span aria-hidden className="absolute right-3 top-3 text-slate-500 transition group-hover:translate-x-0.5">→</span>
                    <span className="mt-1.5 block text-[13px] text-slate-600 break-keep">{c.desc}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
