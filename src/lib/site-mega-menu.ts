import { shellStrings } from "@/lib/i18n/shell";
import { resourcesNavGroups } from "@/lib/resources-nav-groups";
import { servicesNavGroups } from "@/lib/services-nav-groups";
import { groupCompanies } from "@/lib/site-content";
import type { SiteLocale } from "@/lib/site-locale";
import { pickLocale, withLocalePrefix } from "@/lib/site-locale";

export type MegaMenuLink = { href: string; label: string };

export type MegaMenuGroup = { heading: string; items: MegaMenuLink[] };

export type MegaMenuSection = {
  title: string;
  titleHref?: string;
  items: MegaMenuLink[];
};

export type MegaMenuColumn = {
  title: string;
  titleHref?: string;
  items?: MegaMenuLink[];
  groups?: MegaMenuGroup[];
  /** 서비스: 제목 1개 + 2열 그룹을 행 단위로 정렬 */
  layout?: "default" | "services-split" | "group-with-news";
  /** 그룹사 열 하단에 소식 등 추가 섹션 */
  stackedBelow?: MegaMenuSection;
};

export function buildSiteMegaMenuColumns(locale: SiteLocale): MegaMenuColumn[] {
  const shell = shellStrings(locale);

  const aboutItems: MegaMenuLink[] = [
    {
      href: withLocalePrefix("/about", locale),
      label: pickLocale(locale, { ko: "MSV 소개", en: "About MSV", zh: "MSV 介绍" }),
    },
    {
      href: withLocalePrefix("/about/team", locale),
      label: pickLocale(locale, { ko: "구성원", en: "Team", zh: "团队" }),
    },
    {
      href: withLocalePrefix("/about/clients", locale),
      label: pickLocale(locale, { ko: "고객사", en: "Clients", zh: "客户" }),
    },
    {
      href: withLocalePrefix("/group", locale),
      label: pickLocale(locale, { ko: "그룹사", en: "Group companies", zh: "集团公司" }),
    },
    ...groupCompanies.map((g) => ({
      href: withLocalePrefix(`/group/${g.slug}`, locale),
      label: g.menuLabel,
    })),
  ];

  const serviceGroups = servicesNavGroups(locale).map((g) => ({
    heading: g.heading,
    items: g.items.map((i) => ({
      href: withLocalePrefix(i.href, locale),
      label: i.label,
    })),
  }));

  const servicesColumn: MegaMenuColumn = {
    title: shell.services,
    titleHref: withLocalePrefix("/services", locale),
    groups: serviceGroups,
    layout: "services-split",
  };

  const softwareItems: MegaMenuLink[] = [
    {
      href: withLocalePrefix("/software", locale),
      label: pickLocale(locale, { ko: "소프트웨어 개요", en: "Software overview", zh: "软件总览" }),
    },
    {
      href: withLocalePrefix("/software/mvs", locale),
      label: pickLocale(locale, { ko: "업무 통합 시스템 (MVS)", en: "Integrated Business System (MVS)", zh: "业务集成系统（MVS）" }),
    },
    {
      href: withLocalePrefix("/software/herenow", locale),
      label: pickLocale(locale, { ko: "출퇴근 기록 (HeresNow)", en: "Attendance (HeresNow)", zh: "考勤系统（HeresNow）" }),
    },
    {
      href: withLocalePrefix("/software/payroll-mailer", locale),
      label: pickLocale(locale, {
        ko: "급여 명세서 이메일",
        en: "Payroll payslip email",
        zh: "工资单邮件",
      }),
    },
    {
      href: withLocalePrefix("/software/ics", locale),
      label: "India Company Search (ICS)",
    },
    {
      href: withLocalePrefix("/software/wisc", locale),
      label: "WISC",
    },
    {
      href: withLocalePrefix("/software/frro", locale),
      label: pickLocale(locale, {
        ko: "FRRO 업무 트레킹 시스템",
        en: "FRRO Workflow Tracking System",
        zh: "FRRO 业务跟踪系统",
      }),
    },
    {
      href: withLocalePrefix("/software#web", locale),
      label: pickLocale(locale, { ko: "웹사이트 개발", en: "Website development", zh: "网站建设" }),
    },
  ];

  const resourceGroups = resourcesNavGroups(locale).map((g) => ({
    heading: g.heading,
    items: g.items.map((i) => ({
      href: i.external ? i.href : withLocalePrefix(i.href, locale),
      label: i.label,
    })),
  }));

  const resourcesColumn: MegaMenuColumn = {
    title: shell.resources,
    titleHref: withLocalePrefix("/articles", locale),
    groups: resourceGroups,
  };

  const newsItems: MegaMenuLink[] = [
    {
      href: withLocalePrefix("/notice", locale),
      label: pickLocale(locale, { ko: "공지사항", en: "Announcements", zh: "公告" }),
    },
    {
      href: withLocalePrefix("/ongoing", locale),
      label: pickLocale(locale, { ko: "프로젝트 현황", en: "Project status", zh: "项目动态" }),
    },
  ];

  return [
    { title: shell.about, titleHref: withLocalePrefix("/about", locale), items: aboutItems },
    servicesColumn,
    { title: shell.software, titleHref: withLocalePrefix("/software", locale), items: softwareItems },
    resourcesColumn,
    { title: shell.news, titleHref: withLocalePrefix("/notice", locale), items: newsItems },
  ];
}

export function megaMenuUiStrings(locale: SiteLocale) {
  return {
    openMenu: pickLocale(locale, { ko: "전체 메뉴 열기", en: "Open site menu", zh: "打开全站菜单" }),
    closeMenu: pickLocale(locale, { ko: "메뉴 닫기", en: "Close menu", zh: "关闭菜单" }),
    menuTitle: pickLocale(locale, { ko: "사이트 메뉴", en: "Site menu", zh: "网站菜单" }),
    home: shellStrings(locale).home,
    contact: shellStrings(locale).contact,
  };
}
