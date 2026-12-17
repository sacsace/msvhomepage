"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/require-admin";
import { deleteWebsiteProject, saveWebsiteProject } from "@/lib/website-projects";

export async function changeWebsiteProject(
  id: string | null,
  _previous: string,
  form: FormData,
): Promise<string> {
  if (await requireAdmin()) return "auth";

  try {
    if (form.get("operation") === "delete" && id) {
      await deleteWebsiteProject(id);
    } else {
      const href = String(form.get("href") ?? "").trim();
      const label = String(form.get("label") ?? "").trim();
      const noteKo = String(form.get("noteKo") ?? "").trim();
      const noteEn = String(form.get("noteEn") ?? "").trim();
      const noteZh = String(form.get("noteZh") ?? "").trim();
      const url = URL.canParse(href) ? new URL(href) : null;
      if (!url || !["http:", "https:"].includes(url.protocol) || url.username || url.password || href.length > 2048) {
        return "url";
      }
      if (!label || label.length > 160 || [noteKo, noteEn, noteZh].some((note) => note.length > 300)) {
        return "fields";
      }
      await saveWebsiteProject(id, { href: url.href, label, noteKo, noteEn, noteZh });
    }
  } catch (error) {
    console.error("Website project update failed", error);
    return "failed";
  }

  revalidatePath("/admin/website-projects");
  for (const prefix of ["", "/en", "/zh"]) revalidatePath(`${prefix}/software`);
  return "saved";
}
