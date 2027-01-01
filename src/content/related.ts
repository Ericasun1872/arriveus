export type RelatedLink = {
  href: string;
  label: string;
};

/** Extra inbound links for guides that otherwise sit only on a category list. */
export const relatedGuides: Record<string, RelatedLink[]> = {
  "life/first-week": [
    { href: "/guides/bank/open-account", label: "미국 은행 계좌 개설" },
    { href: "/guides/bank/send-money", label: "미국-한국 송금" },
    { href: "/guides/tax/ssn-apply", label: "미국 SSN 발급" },
    { href: "/guides/medical/health-insurance", label: "미국 건강보험·오바마케어" },
  ],
  "life/korean-community": [
    { href: "/guides/medical/korean-doctors", label: "한인 의사·한국어 병원 찾기" },
    { href: "/guides/life/korean-documents", label: "한국 서류·아포스티유" },
    { href: "/guides/life/first-week", label: "도착 첫 7일" },
  ],
  "life/korean-documents": [
    { href: "/guides/tax/ssn-apply", label: "미국 SSN 발급" },
    { href: "/guides/dmv/license-transfer", label: "한국 면허를 미국 면허로 교환" },
    { href: "/guides/life/korean-community", label: "영사관·한인 커뮤니티" },
  ],
  "bank/open-account": [
    { href: "/guides/bank/account-by-status", label: "신분별 계좌 개설" },
    { href: "/guides/bank/direct-deposit", label: "급여 자동입금" },
    { href: "/guides/bank/debit-overdraft", label: "직불카드·오버드래프트" },
    { href: "/guides/bank/send-money", label: "미국-한국 송금" },
  ],
  "bank/account-by-status": [
    { href: "/guides/bank/open-account", label: "은행 계좌 개설" },
    { href: "/guides/tax/itin-ssn", label: "SSN과 ITIN 차이" },
    { href: "/guides/bank/first-credit-card", label: "첫 신용카드" },
  ],
  "bank/first-credit-card": [
    { href: "/guides/bank/credit-build", label: "신용점수 올리기" },
    { href: "/guides/bank/debit-overdraft", label: "직불카드·오버드래프트" },
    { href: "/guides/bank/open-account", label: "은행 계좌 개설" },
  ],
  "bank/direct-deposit": [
    { href: "/guides/bank/open-account", label: "은행 계좌 개설" },
    { href: "/guides/job/work-documents", label: "입사 근로 서류" },
    { href: "/guides/bank/send-money", label: "미국-한국 송금" },
  ],
  "bank/send-money": [
    { href: "/guides/bank/open-account", label: "은행 계좌 개설" },
    { href: "/guides/tax/fbar-foreign", label: "FBAR·해외금융 신고" },
    { href: "/guides/life/first-week", label: "도착 첫 7일" },
  ],
  "bank/debit-overdraft": [
    { href: "/guides/bank/open-account", label: "은행 계좌 개설" },
    { href: "/guides/bank/first-credit-card", label: "첫 신용카드" },
    { href: "/guides/bank/direct-deposit", label: "급여 자동입금" },
  ],
  "dmv/license-transfer": [
    { href: "/guides/dmv/states", label: "주별 DMV 가이드" },
    { href: "/guides/dmv/first-license", label: "운전면허 신규 발급" },
    { href: "/guides/life/korean-documents", label: "한국 서류·아포스티유" },
  ],
  "dmv/license-renewal": [
    { href: "/guides/dmv/real-id", label: "REAL ID" },
    { href: "/guides/dmv/address-change", label: "면허 주소 변경" },
    { href: "/guides/dmv/states", label: "주별 DMV 가이드" },
  ],
  "dmv/address-change": [
    { href: "/guides/life/address-mail", label: "주소·우편·USPS" },
    { href: "/guides/dmv/license-renewal", label: "운전면허 갱신" },
    { href: "/guides/dmv/vehicle-registration", label: "차량 등록" },
  ],
  "dmv/state-id": [
    { href: "/guides/dmv/real-id", label: "REAL ID" },
    { href: "/guides/bank/open-account", label: "은행 계좌 개설" },
    { href: "/guides/dmv/first-license", label: "운전면허 신규 발급" },
  ],
  "medical/health-insurance": [
    { href: "/guides/medical/korean-doctors", label: "한인 의사·한국어 병원 찾기" },
    { href: "/guides/medical/low-income-insurance", label: "Medicaid·CHIP" },
    { href: "/guides/medical/find-doctor", label: "병원·의사 찾기" },
  ],
  "medical/find-doctor": [
    { href: "/guides/medical/korean-doctors", label: "한인 의사·한국어 병원 찾기" },
    { href: "/guides/medical/health-insurance", label: "건강보험·오바마케어" },
    { href: "/guides/medical/pharmacy", label: "약국·처방전" },
  ],
  "tax/file-taxes": [
    { href: "/guides/tax/ssn-apply", label: "미국 SSN 발급" },
    { href: "/guides/tax/diy-file-taxes", label: "혼자 세금보고" },
    { href: "/guides/tax/state-taxes", label: "주세 기본" },
    { href: "/guides/tax/fbar-foreign", label: "FBAR·해외금융" },
  ],
  "tax/ssn-apply": [
    { href: "/guides/tax/itin-ssn", label: "SSN과 ITIN 차이" },
    { href: "/guides/job/work-documents", label: "입사 근로 서류" },
    { href: "/guides/life/korean-documents", label: "한국 서류·아포스티유" },
  ],
  "tax/estimated-taxes": [
    { href: "/guides/tax/file-taxes", label: "첫 세금보고" },
    { href: "/guides/job/small-business", label: "스몰 비즈니스" },
    { href: "/guides/tax/state-taxes", label: "주세 기본" },
  ],
  "tax/state-taxes": [
    { href: "/guides/tax/file-taxes", label: "첫 세금보고" },
    { href: "/guides/tax/estimated-taxes", label: "예상세" },
    { href: "/guides/job/small-business", label: "스몰 비즈니스" },
  ],
  "tax/fbar-foreign": [
    { href: "/guides/tax/file-taxes", label: "첫 세금보고" },
    { href: "/guides/bank/send-money", label: "미국-한국 송금" },
    { href: "/guides/tax/state-taxes", label: "주세 기본" },
  ],
  "immigration/uscis-account": [
    { href: "/guides/immigration/family-green-card", label: "가족 초청 영주권" },
    { href: "/guides/immigration/biometrics-interview", label: "지문·인터뷰" },
    { href: "/guides/immigration/common-forms", label: "USCIS 양식" },
  ],
  "immigration/family-green-card": [
    { href: "/guides/immigration/uscis-account", label: "USCIS 계정·케이스 조회" },
    { href: "/guides/immigration/common-forms", label: "USCIS 양식" },
    { href: "/guides/immigration/naturalization-n400", label: "귀화·시민권" },
  ],
  "immigration/ice-rights": [
    { href: "/guides/immigration/i94-travel", label: "I-94·여행" },
    { href: "/guides/life/emergency-911", label: "911·응급" },
    { href: "/guides/life/korean-community", label: "영사관·한인 커뮤니티" },
  ],
  "job/work-documents": [
    { href: "/guides/tax/ssn-apply", label: "미국 SSN 발급" },
    { href: "/guides/bank/direct-deposit", label: "급여 자동입금" },
    { href: "/guides/job/work-authorization", label: "합법 근로 확인" },
  ],
  "job/unemployment": [
    { href: "/guides/job/job-search", label: "온라인 구직" },
    { href: "/guides/life/public-benefits", label: "공공 혜택" },
    { href: "/guides/job/wage-scams", label: "임금 체불·취업 사기" },
  ],
  "job/workplace-discrimination": [
    { href: "/guides/job/wage-scams", label: "임금 체불·취업 사기" },
    { href: "/guides/job/work-authorization", label: "합법 근로 확인" },
    { href: "/guides/job/workplace-injury", label: "산재·직장 부상" },
  ],
  "housing/rent-apartment": [
    { href: "/guides/housing/lease-basics", label: "리스 계약 읽기" },
    { href: "/guides/housing/rental-scams", label: "렌트 사기 주의" },
    { href: "/guides/bank/open-account", label: "은행 계좌 개설" },
  ],
  "housing/eviction-landlord": [
    { href: "/guides/housing/lease-basics", label: "리스 계약 읽기" },
    { href: "/guides/housing/security-deposit", label: "보증금" },
    { href: "/guides/housing/rental-scams", label: "렌트 사기 주의" },
  ],
  "housing/first-time-buyer-help": [
    { href: "/guides/housing/buy-home", label: "집 구입·모기지" },
    { href: "/guides/bank/credit-build", label: "신용점수 올리기" },
    { href: "/guides/housing/rent-apartment", label: "아파트 렌트" },
  ],
};

export const stateDoctorLinks: Record<string, RelatedLink[]> = {
  wa: [{ href: "/guides/medical/korean-doctors/seattle", label: "시애틀 한인 의사 찾기" }],
  ca: [
    { href: "/guides/medical/korean-doctors/los-angeles", label: "LA 한인 의사 찾기" },
    { href: "/guides/medical/korean-doctors/bay-area", label: "베이 에어리어 한인 의사 찾기" },
  ],
  ny: [{ href: "/guides/medical/korean-doctors/new-york", label: "뉴욕 한인 의사 찾기" }],
  tx: [
    { href: "/guides/medical/korean-doctors/dallas", label: "댈러스 한인 의사 찾기" },
    { href: "/guides/medical/korean-doctors/houston", label: "휴스턴 한인 의사 찾기" },
  ],
  fl: [{ href: "/guides/medical/korean-doctors/miami", label: "마이애미 한인 의사 찾기" }],
  il: [{ href: "/guides/medical/korean-doctors/chicago", label: "시카고 한인 의사 찾기" }],
  nj: [{ href: "/guides/medical/korean-doctors/new-york", label: "뉴욕·뉴저지 한인 의사 찾기" }],
  va: [
    {
      href: "/guides/medical/korean-doctors/northern-virginia",
      label: "북버지니아 한인 의사 찾기",
    },
  ],
  ga: [{ href: "/guides/medical/korean-doctors/atlanta", label: "애틀랜타 한인 의사 찾기" }],
  ma: [{ href: "/guides/medical/korean-doctors/boston", label: "보스턴 한인 의사 찾기" }],
};

export function getRelatedGuides(category: string, slug: string): RelatedLink[] {
  return relatedGuides[`${category}/${slug}`] ?? [];
}
