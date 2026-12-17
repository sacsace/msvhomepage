import Link from "next/link";
import { ADMIN_PAGE_LEAD_CLASS } from "@/lib/admin-page-layout";
import { getAdminUiLocale } from "@/lib/admin-ui-locale";
import { readWebsiteProjects } from "@/lib/website-projects";
import { WebsiteProjectForm } from "./WebsiteProjectForm";

export default async function AdminWebsiteProjectsPage() {
  const [locale, sites] = await Promise.all([getAdminUiLocale(), readWebsiteProjects()]);
  const en = locale === "en";

  return (
    <div>
      <h1 className="text-xl font-semibold text-zinc-900">{en ? "Website projects" : "웹사이트 개발 사례"}</h1>
      <p className={ADMIN_PAGE_LEAD_CLASS}>
        {en ? "Manage the development portfolio shown on the software page." : "소프트웨어 페이지에 공개되는 웹사이트 개발 사례를 관리합니다."}
        {" "}
        <Link href={en ? "/en/software#web" : "/software#web"} className="underline">
          {en ? "View public list" : "공개 목록 보기"}
        </Link>
      </p>
      <section className="mt-6 space-y-4 rounded-lg border border-zinc-200 bg-white p-4 sm:p-6">
        <h2 className="text-base font-semibold">{en ? "Add a website" : "새 웹사이트 등록"}</h2>
        <WebsiteProjectForm locale={locale} />
      </section>
      <ul className="mt-6 space-y-3">
        {sites.map((site) => (
          <li key={site.id}>
            <details className="rounded-lg border border-zinc-200 bg-white p-4 sm:px-6">
              <summary className="cursor-pointer break-words font-medium">{site.label}</summary>
              <div className="mt-4">
                <WebsiteProjectForm key={JSON.stringify(site)} site={site} locale={locale} />
              </div>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}
