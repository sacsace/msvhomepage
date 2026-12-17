import { softwareLandingCopy } from "@/lib/i18n/software-landing-locale";
import { prisma } from "@/lib/prisma";
import { withRecoverableDbRead } from "@/lib/prisma-read-fallback";

export type WebsiteProjectFields = {
  href: string;
  label: string;
  noteKo: string;
  noteEn: string;
  noteZh: string;
};

export type WebsiteProject = WebsiteProjectFields & { id: string };

const english = softwareLandingCopy("en").webSites;
const chinese = softwareLandingCopy("zh").webSites;
const defaults: WebsiteProject[] = softwareLandingCopy("ko").webSites.map(({ href, label, note }) => ({
  id: `default:${new URL(href).hostname}`,
  href,
  label,
  noteKo: note,
  noteEn: english.find((site) => site.href === href)?.note ?? note,
  noteZh: chinese.find((site) => site.href === href)?.note ?? note,
}));

export async function readWebsiteProjects(): Promise<WebsiteProject[]> {
  const rows = await prisma.websiteProject.findMany({ orderBy: [{ createdAt: "asc" }, { id: "asc" }] });
  const saved = new Map(rows.map((row) => [row.id, row]));
  const inherited = defaults.flatMap((site) => {
    const row = saved.get(site.id);
    saved.delete(site.id);
    return row?.deleted ? [] : [row ?? site];
  });
  return [...inherited, ...Array.from(saved.values()).filter((row) => !row.deleted)];
}

export async function readPublicWebsiteProjects(): Promise<WebsiteProject[]> {
  return withRecoverableDbRead(defaults, readWebsiteProjects);
}

export async function saveWebsiteProject(id: string | null, fields: WebsiteProjectFields) {
  if (!id) return prisma.websiteProject.create({ data: fields });
  if (defaults.some((site) => site.id === id)) {
    return prisma.websiteProject.upsert({ where: { id }, create: { id, ...fields }, update: fields });
  }
  return prisma.websiteProject.update({ where: { id }, data: fields });
}

export async function deleteWebsiteProject(id: string) {
  const site = defaults.find((item) => item.id === id);
  if (site) {
    await prisma.websiteProject.upsert({
      where: { id },
      create: { ...site, deleted: true },
      update: { deleted: true },
    });
  } else {
    await prisma.websiteProject.deleteMany({ where: { id } });
  }
}
