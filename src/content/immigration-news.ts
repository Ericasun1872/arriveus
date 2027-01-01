/** 홈 이민 소식. 문호가 바뀌면 이 파일의 월과 문장만 교체한다. */
export const immigrationNews = {
  monthLabel: "2027년 1월 기준",
  title: "이민 소식",
  items: [
    {
      label: "문호 · 한국 출생",
      body: "최종 승인일은 EB-1과 EB-5 일반이 현재(C), EB-2는 2026년 1월 1일, EB-3는 2024년 8월 15일, 가족 F2A는 2026년 12월 22일입니다. 12월보다 EB-2는 9개월, EB-3는 2개월, F2A는 1개월 앞당겨졌습니다. 미국 안 I-485는 USCIS가 안내하는 접수 가능일을 보며, 그 외 국가 기준 F2A는 현재, EB-2는 2026년 8월 15일, EB-3는 2024년 11월 1일입니다. 국무부는 앞으로 날짜가 다시 뒤로 밀릴 수 있다고 안내했습니다.",
    },
    {
      label: "이미 시행",
      body: "2026년 9월 18일 이후 신청부터 퍼블릭 차지 심사 범위가 넓어졌습니다. 미국 직원 50명 초과이면서 절반 이상이 H-1B·L-1인 일부 고용주의 연장에는 $4,000 수수료가 붙습니다. EB-5 수수료는 2026년 11월 30일부터 올랐습니다.",
    },
    {
      label: "아직 확정 아님",
      body: "새 H-1B에 붙이려던 $100,000은 법원 결정으로 USCIS가 현재 받지 않습니다. 항소 중이라 다시 걷을 수 있습니다. 추첨 대상 H-1B $103,265 추가 수수료는 제안 단계입니다.",
    },
  ],
  links: [
    {
      label: "1월 Visa Bulletin",
      href: "https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin/2027/visa-bulletin-for-january-2027.html",
    },
    {
      label: "USCIS 접수 차트",
      href: "https://www.uscis.gov/visabulletininfo",
    },
    {
      label: "이민 가이드",
      href: "/guides/immigration",
    },
  ],
  note: "법률 자문이 아닙니다. 문호 숫자는 다음 달에 바뀝니다. 한국 출생은 중국·인도·멕시코·필리핀이 아닌 「그 외 국가」 칸입니다.",
} as const;
