import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { StandardPageBody } from "@/components/layout/StandardPageBody";
import { frroScreenGuide } from "@/lib/i18n/frro-screen-guide";
import { getRequestLocale } from "@/lib/get-request-locale";
import { staticPageSeoLocalized } from "@/lib/seo-metadata";
import { pickLocale, withLocalePrefix } from "@/lib/site-locale";

const copy = {
  ko: {
    title: "FRRO 업무 트레킹 시스템",
    description: "인도 FRRO 업무의 진행 상태와 후속 조치를 추적합니다.",
    trackingTitle: "어떤 업무를 추적하나요?",
    trackingBody:
      "외국인 등록이나 체류 기간 연장 등 FRRO 업무를 건별로 확인할 수 있습니다. 신청 준비, 접수, 추가 서류 요청, 처리 완료 등 현재 단계에 따라 다음에 확인할 일을 파악하는 데 활용합니다.",
    open: "FRRO 트레킹 시스템 열기",
    back: "운영 소프트웨어 목록",
  },
  en: {
    title: "FRRO Workflow Tracking System",
    description: "Track the status of FRRO cases and follow-up actions in India.",
    trackingTitle: "What can you track?",
    trackingBody:
      "Follow individual FRRO cases, such as foreigner registration and extensions of stay. Check whether a case is in preparation, has been submitted, needs additional documents or has been completed, and see what needs follow-up.",
    open: "Open the FRRO tracking system",
    back: "Back to operations software",
  },
  zh: {
    title: "FRRO 业务跟踪系统",
    description: "跟踪印度 FRRO 业务的办理进度和后续事项。",
    trackingTitle: "可以跟踪哪些业务？",
    trackingBody:
      "按个案查看外国人登记、延长停留期限等 FRRO 业务。根据申请准备、已提交、需补交材料或已办结等阶段，了解下一步需要跟进的事项。",
    open: "打开 FRRO 跟踪系统",
    back: "返回运营软件列表",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { title, description } = pickLocale(locale, copy);
  return staticPageSeoLocalized("/software/frro", { title, description }, locale);
}

export default async function SoftwareFrroPage() {
  const locale = await getRequestLocale();
  const c = pickLocale(locale, copy);
  const guide = pickLocale(locale, frroScreenGuide);
  const stages = pickLocale(locale, {
    ko: ["서류 준비", "서류 검토", "신청 접수", "FRRO 심사", "승인 완료", "업무 완료"],
    en: ["Preparation", "Document review", "Submitted", "FRRO review", "Approved", "Closed"],
    zh: ["准备材料", "审核材料", "已提交", "FRRO 审核", "已批准", "已办结"],
  });

  return (
    <>
      <PageHeader title={c.title} description={c.description} descriptionWide />
      <StandardPageBody className="space-y-8">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-semibold text-msv-navy">{c.trackingTitle}</h2>
          <p className="mt-4 max-w-3xl break-keep text-sm leading-relaxed text-slate-600 sm:text-base">
            {c.trackingBody}
          </p>
          <a
            href="https://frro.mvsystem.in"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex gap-2 rounded-lg bg-msv-navy px-4 py-2 text-sm font-semibold text-white transition hover:bg-msv-navy/90"
          >
            {c.open} <span aria-hidden>↗</span>
          </a>
        </section>
        <div className="space-y-6">
          {guide.sections.map((section, index) => (
            <section key={section.title} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-msv-navy">{section.title}</h2>
              <p className="mt-3 break-keep text-sm leading-relaxed text-slate-600 sm:text-base">
                {section.body}
              </p>
              <figure className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-3">
                  <span className="text-sm font-semibold text-msv-navy">MSV FRRO Tracker System</span>
                  <span className="text-xs text-slate-600">{guide.label}</span>
                </figcaption>
                <div className="space-y-4 p-4 sm:p-6">
                  <p className="text-lg font-semibold text-msv-navy">{section.title}</p>
                  {index === 3 && (
                    <dl className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {section.rows.map(({ label, value }) => (
                        <div key={label} className="rounded-lg border border-slate-200 bg-white p-3">
                          <dt className="text-xs text-slate-600">{label}</dt>
                          <dd className="mt-2 text-sm font-semibold text-msv-navy">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {index === 2 && (
                    <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                      {stages.map((stage, stageIndex) => (
                        <li key={stage} className={`rounded-md border px-3 py-2 text-xs font-medium ${stageIndex === 3 ? "border-msv-navy bg-msv-navy text-white" : "border-slate-200 bg-white text-slate-600"}`}>
                          {stageIndex + 1}. {stage}
                        </li>
                      ))}
                    </ol>
                  )}
                  {index !== 3 && (
                    <dl className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                      {section.rows.map(({ label, value }) => (
                        <div key={label} className="grid grid-cols-2 items-center gap-3 border-b border-slate-100 px-4 py-2.5 text-sm last:border-b-0">
                          <dt className="text-slate-600">{label}</dt>
                          <dd className={index === 0 ? "min-h-8 rounded-md border border-slate-200 px-3 py-1.5 font-medium text-msv-navy" : "font-medium text-msv-navy"}>
                            {value ?? (
                              <>
                                <span aria-hidden="true" className="inline-block h-3 w-20 max-w-full rounded bg-slate-400 blur-[3px]" />
                                <span className="sr-only">••••••••</span>
                              </>
                            )}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </figure>
            </section>
          ))}
        </div>
        <Link
          href={withLocalePrefix("/software", locale)}
          className="inline-flex text-sm font-semibold text-msv-navy underline underline-offset-4 hover:text-msv-blue"
        >
          {c.back}
        </Link>
      </StandardPageBody>
    </>
  );
}
