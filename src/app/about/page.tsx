import Link from "next/link";
import { staticPageSeo } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: staticPageSeo.about.title,
  description: staticPageSeo.about.description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-6 text-sm text-[var(--muted)]">
        <Link href="/" className="hover:text-[var(--brand)]">
          홈
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[var(--ink)]">소개</span>
      </nav>

      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--ink)]">
        ArriveUS 소개
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
        ArriveUS는 미국에 거주하거나 막 도착한 한국인이 자주 막히는 절차—전화번호,
        학교, 은행, DMV, 의료, 세금, 이민국, 취업, 주거—를 한국어로 정리한 정착
        가이드 사이트입니다. 공식 기관 링크와 준비물·순서를 우선하고, 특정
        업체·변호사를 대신 추천하지 않습니다.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
        제공 정보는 일반적인 참고용이며 법률·세무·의료·이민·취업 알선 자문이
        아닙니다. 최종 확인은 해당 주·연방 공식 안내와 자격 있는 전문가에게
        맡기세요.
      </p>

      <section className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/50 px-5 py-5">
        <h2 className="text-base font-semibold text-[var(--ink)]">
          도움이 되셨나요?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          응원·후원 한마디, 또는 광고·협찬·채용 게재 문의는 별도 페이지에서
          메일로 받을 수 있습니다. 가이드 본문을 가리는 팝업은 쓰지 않습니다.
        </p>
        <Link
          href="/support"
          className="mt-3 inline-flex text-sm font-semibold text-[var(--brand)] hover:underline"
        >
          후원·응원·광고·협찬 안내 →
        </Link>
      </section>

      <ul className="mt-8 space-y-2 text-sm">
        <li>
          <Link href="/guides/life/first-week" className="font-semibold text-[var(--brand)] hover:underline">
            도착 첫 7일부터 시작 →
          </Link>
        </li>
        <li>
          <Link href="/search" className="font-semibold text-[var(--brand)] hover:underline">
            가이드 검색 →
          </Link>
        </li>
        <li>
          <Link href="/support" className="font-semibold text-[var(--brand)] hover:underline">
            후원·광고·협찬 →
          </Link>
        </li>
        <li>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="font-semibold text-[var(--brand)] hover:underline"
          >
            {siteConfig.contactEmail}
          </a>
        </li>
      </ul>
    </div>
  );
}
