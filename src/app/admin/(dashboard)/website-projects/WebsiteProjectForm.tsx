"use client";

import { useActionState } from "react";
import type { AdminUiLocale } from "@/lib/admin-ui-locale-constants";
import type { WebsiteProject } from "@/lib/website-projects";
import { changeWebsiteProject } from "./actions";

const messages = {
  ko: { auth: "다시 로그인해 주세요.", url: "http 또는 https로 시작하는 웹사이트 주소를 입력하세요.", fields: "표시 이름과 설명의 길이를 확인하세요.", failed: "변경사항을 저장하지 못했습니다.", saved: "반영했습니다." },
  en: { auth: "Sign in again.", url: "Enter a website URL starting with http or https.", fields: "Check the display name and description lengths.", failed: "Could not save the change.", saved: "Changes applied." },
};

export function WebsiteProjectForm({ site, locale }: { site?: WebsiteProject; locale: AdminUiLocale }) {
  const [status, action, pending] = useActionState(changeWebsiteProject.bind(null, site?.id ?? null), "");
  const en = locale === "en";
  const fields = [
    { name: "href", label: en ? "Website URL" : "웹사이트 주소", maxLength: 2048, type: "url" },
    { name: "label", label: en ? "Display name" : "표시 이름", maxLength: 160, type: "text" },
    { name: "noteKo", label: en ? "Description (Korean)" : "한국어 설명", maxLength: 300, type: "text" },
    { name: "noteEn", label: en ? "Description (English)" : "영어 설명", maxLength: 300, type: "text" },
    { name: "noteZh", label: en ? "Description (Chinese)" : "중국어 설명", maxLength: 300, type: "text" },
  ] as const;
  const message = messages[locale][status as keyof typeof messages.ko];

  return (
    <form action={action}>
      <fieldset disabled={pending} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {fields.map(({ name, label, maxLength, type }) => (
            <label key={name} className="block min-w-0 text-sm font-medium text-zinc-800">
              {label}
              <input
                className="mt-1 w-full rounded border border-zinc-300 bg-white px-3 py-2 font-normal"
                name={name}
                type={type}
                maxLength={maxLength}
                required={name === "href" || name === "label"}
                defaultValue={site?.[name] ?? ""}
                suppressHydrationWarning
              />
            </label>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50">
            {site ? (en ? "Save" : "수정 저장") : (en ? "Add website" : "웹사이트 등록")}
          </button>
          {site && (
            <button
              type="submit"
              name="operation"
              value="delete"
              formNoValidate
              className="rounded border border-red-200 px-4 py-2 text-sm text-red-700"
              onClick={(event) => {
                if (!window.confirm(en ? "Delete this website from the public list?" : "공개 목록에서 이 웹사이트를 삭제할까요?")) {
                  event.preventDefault();
                }
              }}
            >
              {en ? "Delete" : "삭제"}
            </button>
          )}
          <p role="status" className={status === "saved" ? "text-sm text-green-800" : "text-sm text-red-700"}>
            {pending ? (en ? "Saving…" : "처리 중…") : message}
          </p>
        </div>
      </fieldset>
    </form>
  );
}
