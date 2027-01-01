export type SeoCopy = {
  title: string;
  description: string;
};

export const categorySeo: Record<string, SeoCopy> = {
  life: {
    title: "미국 생활 정착 가이드",
    description:
      "미국 도착 첫 주, 전화번호, 학교·보육, ESL, 공공 혜택, 응급, 한인 커뮤니티까지 한국인이 먼저 찾는 생활 정보를 정리했습니다.",
  },
  dmv: {
    title: "미국 운전면허·DMV 가이드",
    description:
      "미국 운전면허 신규 발급·갱신, 한국 면허 교환, REAL ID, 자동차 보험, 주별 DMV 차이를 단계별로 안내합니다.",
  },
  bank: {
    title: "미국 은행 계좌 개설·신용카드 가이드",
    description:
      "미국 은행 계좌 개설, 첫 신용카드, 신용점수, Direct Deposit, 한국 송금까지 정착 초기에 필요한 금융 절차를 모았습니다.",
  },
  medical: {
    title: "미국 건강보험·병원 이용 가이드",
    description:
      "미국 건강보험·오바마케어, Medicaid·메디케어, 병원·한인 의사 찾기, 약국·치과·정신건강 이용 방법을 안내합니다.",
  },
  tax: {
    title: "미국 세금보고·SSN 가이드",
    description:
      "미국 첫 세금보고, SSN·ITIN 발급, 예상세, 주세, FBAR·해외금융 신고 등 한국인이 자주 묻는 세금 절차를 정리했습니다.",
  },
  immigration: {
    title: "미국 이민국(USCIS)·비자 가이드",
    description:
      "USCIS 계정·케이스 조회, 비자·EAD, I-94, OPT, 영주권·귀화, ICE 안내까지 미국 체류에 필요한 이민국 정보를 모았습니다.",
  },
  job: {
    title: "미국 취업·구직 가이드",
    description:
      "미국 이력서·면접, 합법 근로, 온라인 구직, 현장·홈케어 일자리, 임금 체불·산재·실업급여 신청 방법을 안내합니다.",
  },
  housing: {
    title: "미국 아파트 렌트·주거 가이드",
    description:
      "미국 아파트 임대, 보증금, 리스 계약, 유틸리티, 렌트 사기, 집 구입·시니어 주거까지 주거 정착 정보를 정리했습니다.",
  },
};

export const staticPageSeo: Record<string, SeoCopy> = {
  home: {
    title: "ArriveUS — 한국인을 위한 미국 정착 가이드",
    description:
      "한국인을 위한 미국 정착 가이드. 생활, DMV, 은행, 의료, 세금, 이민국(USCIS), 취업, 주거 정보를 단계별로 정리했습니다.",
  },
  about: {
    title: "한국인을 위한 미국 정착 가이드 소개",
    description:
      "ArriveUS는 미국에 막 도착했거나 거주 중인 한국인을 위한 정착 가이드입니다. 생활·DMV·은행·의료·세금·이민국·취업·주거를 단계별로 정리합니다.",
  },
  privacy: {
    title: "개인정보 안내",
    description:
      "ArriveUS 개인정보·쿠키·문의 메일 처리에 대한 간단한 안내입니다.",
  },
  terms: {
    title: "이용약관",
    description:
      "ArriveUS 웹사이트 이용에 관한 일반적인 약관·면책 안내입니다.",
  },
  support: {
    title: "후원·응원·광고·협찬",
    description:
      "ArriveUS가 도움이 되셨다면 응원·후원 메일을 보내 주시거나, 광고·협찬·채용 게재를 문의해 주세요.",
  },
  jobs: {
    title: "채용·광고 문의",
    description:
      "ArriveUS 채용 공고 게시판은 검수 후 운영 예정입니다. 지금은 취업 가이드를 이용하고, 게재·광고 문의는 이메일로 보내 주세요.",
  },
  search: {
    title: "미국 정착 가이드 검색",
    description:
      "도착 첫 주, 은행 계좌, DMV, 건강보험, 취업 등 ArriveUS 미국 정착 가이드를 키워드로 검색합니다.",
  },
  saved: {
    title: "즐겨찾기",
    description:
      "이 기기 브라우저에 저장한 ArriveUS 미국 정착 가이드 목록입니다.",
  },
  dmvStates: {
    title: "미국 주별 DMV·운전면허 가이드",
    description:
      "워싱턴·캘리포니아·뉴욕·텍사스 등 거주 주를 선택해 미국 DMV/DOL 공식 링크와 면허·등록 차이를 확인하세요.",
  },
  koreanDoctors: {
    title: "미국 한인 의사·한국어 병원 찾기",
    description:
      "시애틀·LA·뉴욕·시카고 등에서 한인 의사·한국어 병원·통역을 찾는 방법과 보험 검색·커뮤니티 클리닉 링크를 지역별로 안내합니다.",
  },
};

export const guideSeo: Record<string, SeoCopy> = {
  "life/first-week": {
    title: "미국 도착 첫 7일 체크리스트",
    description:
      "미국 도착 직후 전화번호, 주소, 은행, 보험, 학교, 응급까지 첫 주에 하면 좋은 순서를 한국인 기준으로 정리했습니다.",
  },
  "life/phone-sim": {
    title: "미국 전화번호·유심·휴대폰 개통",
    description:
      "미국 prepaid SIM·eSIM·월정액 요금제 고르는 법과 저소득 전화 할인(Lifeline) 공식 안내를 정리했습니다.",
  },
  "life/school-kids": {
    title: "미국 공립학교 등록·자녀 보육",
    description:
      "미국 공립학교 등록, 예방접종·학군, 보육(Child care)·Head Start·보육비 지원을 찾는 기본 경로입니다.",
  },
  "life/esl-english": {
    title: "미국 ESL·무료 영어 수업 찾기",
    description:
      "미국 무료·저비용 ESL 수업, USALearns·도서관·학군 성인 교실을 찾는 공식 경로를 안내합니다.",
  },
  "life/public-benefits": {
    title: "미국 SNAP·WIC 등 공공 혜택 신청",
    description:
      "미국 식품(SNAP)·영유아(WIC)·실업·혜택 찾기 등 공식 창구에서 자격과 신청 방법을 확인하는 안내입니다.",
  },
  "life/emergency-911": {
    title: "미국 911·응급·재난 대처",
    description:
      "미국에서 생명이 위급할 때 911, 경찰·화재·의료 응급 구분, Ready.gov 재난 대비 기본을 안내합니다.",
  },
  "life/korean-community": {
    title: "미국 한국 영사관·한인 커뮤니티",
    description:
      "주미 한국 공관·영사 서비스와 한인회·교회·도서관 등 미국 지역 한인 커뮤니티를 찾는 방법입니다.",
  },
  "life/address-mail": {
    title: "미국 주소 쓰는 법·USPS 우편",
    description:
      "미국 주소 쓰는 법, 우편함·아파트 유닛, USPS 주소 변경, 은행·USCIS·DMV에 주소를 알리는 순서를 정리했습니다.",
  },
  "life/public-transit": {
    title: "미국 버스·지하철 대중교통 이용",
    description:
      "미국 버스·지하철·통근열차 앱·카드 기본과 주요 도시 공식 교통 사이트를 찾는 방법입니다.",
  },
  "life/korean-documents": {
    title: "미국 제출용 한국 서류·아포스티유·번역",
    description:
      "학교·SSN·이민국·결혼·면허에 쓸 한국 공문서의 아포스티유·영문 번역·사본 인증을 어디서 확인하는지 안내합니다.",
  },
  "dmv/learner-permit": {
    title: "미국 학생·초보 운전 Learner's Permit",
    description:
      "미국에서 처음 운전을 배우는 학생을 위한 Permit 신청, 보호자 동승, 연습 운전, 정식 면허까지의 단계별 안내입니다.",
  },
  "dmv/written-test": {
    title: "미국 운전면허 필기시험 연습 문제",
    description:
      "미국 운전면허·Permit 필기(지식) 시험에서 자주 나오는 유형의 연습 문제입니다. 채점과 해설을 제공합니다.",
  },
  "dmv/license-renewal": {
    title: "미국 운전면허 갱신 방법과 준비물",
    description:
      "미국 운전면허 갱신 절차, 준비물, 온라인·방문 방법과 주별 확인 포인트, REAL ID·시력검사 여부를 정리했습니다.",
  },
  "dmv/first-license": {
    title: "미국 운전면허 신규 발급 방법",
    description:
      "미국에서 처음 운전면허를 받을 때 필요한 서류, 필기·시력·도로시험 순서, Learner Permit과 보험 연계를 안내합니다.",
  },
  "dmv/road-test": {
    title: "미국 운전면허 도로주행 시험 팁",
    description:
      "미국 도로주행(Road Test) 당일 준비물, 차량 요건, 자주 감점되는 실수, 합격 후 절차를 정리했습니다.",
  },
  "dmv/auto-insurance": {
    title: "미국 자동차 보험 가입 기초",
    description:
      "미국 운전·차량 등록에 필요한 최소 보험(Liability 등) 개념과 가입 시 확인할 항목을 안내합니다.",
  },
  "dmv/license-transfer": {
    title: "한국 운전면허를 미국 면허로 교환하는 방법",
    description:
      "한국 등 해외 면허나 다른 주 면허를 미국 주 면허로 바꿀 때 시험 면제·필요 서류·주별 차이를 정리했습니다.",
  },
  "dmv/real-id": {
    title: "미국 REAL ID 운전면허·신분증 안내",
    description:
      "미국 국내선·연방 시설에서 요구되는 REAL ID의 의미, 별 표시 확인, 주별 신청 시 주의점을 정리했습니다.",
  },
  "dmv/address-change": {
    title: "미국 이사 후 운전면허 주소 변경",
    description:
      "미국 이사 후 운전면허·차량 등록 주소를 바꾸는 절차와 USPS·보험·USCIS 등 같이 바꿀 곳을 정리했습니다.",
  },
  "dmv/vehicle-registration": {
    title: "미국 차량 등록·번호판 받는 방법",
    description:
      "미국에서 중고·신차 구매 후 차량 등록(Registration)과 번호판, 보험 연계의 기본 흐름입니다.",
  },
  "dmv/car-rental": {
    title: "미국 렌터카·단기 차량 이용",
    description:
      "미국에서 며칠~몇 달 차가 필요할 때 렌터카, 카셰어, 우버/리프트 선택의 차이와 예약 전 확인할 점입니다.",
  },
  "dmv/buy-car-no-credit": {
    title: "미국 신용 없이 중고차 사는 방법",
    description:
      "미국 신용점수가 없거나 낮을 때 현금·크레딧유니온·공동서명·Buy Here Pay Here 위험을 구분하는 안내입니다.",
  },
  "dmv/car-accident": {
    title: "미국 교통사고·경찰 단속 대처",
    description:
      "미국에서 사고·경찰 정차·티켓이 났을 때 현장에서 할 일, 보험 연락, 티켓 대응의 기본 순서를 정리했습니다.",
  },
  "dmv/traffic-ticket": {
    title: "미국 교통 티켓·벌금·운전 점수",
    description:
      "미국 과속·휴대폰 티켓을 읽는 법, 납부·Contest·교통학교, 운전 점수와 면허 정지 개념을 정리했습니다.",
  },
  "dmv/dui": {
    title: "미국 DUI 음주운전 단속 안내",
    description:
      "미국 음주·약물 운전(DUI/DWI) 단속 직후 절차, 비용 항목, 형사 법원과 DMV 면허 정지가 따로 움직이는 점을 정리했습니다.",
  },
  "dmv/state-id": {
    title: "미국 주 신분증(State ID) 발급",
    description:
      "운전면허 없이 은행·학교·병원에서 쓰는 미국 주 발급 ID 신청 개념과 REAL ID 차이를 안내합니다.",
  },
  "bank/open-account": {
    title: "미국 은행 계좌 개설 방법과 필요 서류",
    description:
      "미국 체킹·세이빙 계좌를 처음 열 때 필요한 서류와 절차입니다. 학생·임시거주자·SSN 유무에 따른 차이도 함께 안내합니다.",
  },
  "bank/account-by-status": {
    title: "미국 유학생·비자별 은행 계좌 개설",
    description:
      "미국 유학생, 임시 비자 거주자, SSN이 아직 없는 경우 등 상황별로 자주 필요한 은행 서류와 팁을 정리했습니다.",
  },
  "bank/first-credit-card": {
    title: "미국 첫 신용카드 만드는 방법",
    description:
      "미국에서 처음 신용카드(또는 Secured card)를 신청하는 절차, 준비물, 거절됐을 때 대안을 단계별로 안내합니다.",
  },
  "bank/credit-build": {
    title: "미국 신용점수 올리는 방법",
    description:
      "미국 신용점수(FICO 등)에 영향을 주는 요소와, 입국 초보가 점수를 차근차근 올리는 실천 방법을 정리했습니다.",
  },
  "bank/direct-deposit": {
    title: "미국 급여 자동입금(Direct Deposit) 설정",
    description:
      "미국 직장 급여를 체킹 계좌로 받는 Direct Deposit 설정 방법과 routing/account number 확인법을 정리했습니다.",
  },
  "bank/send-money": {
    title: "미국-한국 송금 방법·수수료·환율",
    description:
      "미국 계좌에서 한국으로, 또는 한국에서 미국으로 돈을 보낼 때 수수료·환율·소요 시간을 비교하는 기본 안내입니다.",
  },
  "bank/debit-overdraft": {
    title: "미국 직불카드·오버드래프트 수수료",
    description:
      "미국 Debit card 사용, ATM 수수료, 잔액 부족(Overdraft) 수수료를 피하는 기본 습관을 안내합니다.",
  },
  "medical/health-insurance": {
    title: "미국 건강보험·오바마케어 가입 방법",
    description:
      "직장 보험, 오바마케어(Healthcare.gov Marketplace), Medicaid/CHIP 등 미국 건강보험을 구하는 기본 경로입니다.",
  },
  "medical/low-income-insurance": {
    title: "미국 저소득층 Medicaid·CHIP 보험 가입",
    description:
      "소득이 낮을 때 미국 Medicaid·CHIP·Marketplace 보험료 지원 자격 확인과 Healthcare.gov 신청 절차를 안내합니다.",
  },
  "medical/medicare": {
    title: "미국 65세 메디케어 가입 방법",
    description:
      "미국 Medicare Part A·B·C·D 차이, 가입 시기, 지연 페널티, 처방약(Part D) 요금이 해마다 바뀔 수 있는 이유를 정리했습니다.",
  },
  "medical/find-doctor": {
    title: "미국 병원·의사 찾는 방법",
    description:
      "미국 Primary care, Urgent care, ER의 차이부터 예약·보험 적용 확인까지 병원 이용 기본 흐름을 안내합니다.",
  },
  "medical/medical-bills": {
    title: "미국 무보험·응급실 병원비 협상",
    description:
      "보험이 없거나 체류가 불안정할 때 미국 응급실 청구서를 할인·할부·Charity care로 처리하는 실전 안내입니다.",
  },
  "medical/oriental-medicine": {
    title: "미국 한방·침 치료 받는 방법",
    description:
      "미국에서의 침(Acupuncture)·한약·한방 클리닉 이용법, 주 면허 확인, 보험 적용 여부와 찾는 방법을 정리했습니다.",
  },
  "medical/physical-therapy": {
    title: "미국 물리치료 받는 방법",
    description:
      "미국 Physical Therapy(PT) 이용 방법, 의사 Referral·보험 사전승인, 클리닉 찾기와 본인부담을 안내합니다.",
  },
  "medical/dental": {
    title: "미국 치과 진료·치과 보험 안내",
    description:
      "미국에서는 치과가 일반 건강보험과 따로인 경우가 많습니다. Dental insurance, Medicaid 치과, 클리닉 찾기와 비용 확인법입니다.",
  },
  "medical/vision": {
    title: "미국 시력검사·안경·안과 이용",
    description:
      "미국 안경·콘택트·시력검사(Vision)와 안과 진료의 차이, Vision 보험과 찾는 방법을 안내합니다.",
  },
  "medical/mental-health": {
    title: "미국 정신건강 상담·988 안내",
    description:
      "미국에서 우울·불안·스트레스 때 쓰는 988, 주치의·상담·정신과, 보험 네트워크와 위기 대응의 기본 경로입니다.",
  },
  "medical/pharmacy": {
    title: "미국 약국·처방전 받는 방법",
    description:
      "미국 처방전(Rx) 받기, 약국 선택, 보험 Formulary·Prior authorization, 리필·이송의 기본 순서를 정리했습니다.",
  },
  "tax/file-taxes": {
    title: "미국 첫 세금보고 방법 (W-2·1099)",
    description:
      "직장 W-2·프리랜서 1099로 처음 미국 세금보고를 할 때 준비물, Resident/Nonresident 구분, Federal·State 절차를 정리했습니다.",
  },
  "tax/diy-file-taxes": {
    title: "미국 세금보고 혼자 하는 방법",
    description:
      "세무사 없이 IRS Free File·세금 소프트웨어로 미국 세금보고를 혼자 할 때, 해도 되는 경우와 전문가에게 맡길 경우를 안내합니다.",
  },
  "tax/ssn-apply": {
    title: "미국 SSN 발급 방법·준비물·소요 기간",
    description:
      "미국 Social Security Number(SSN) 신청 자격, 준비 서류, SSA 온라인·방문 절차, 카드 수령 후 은행·고용 등록까지 안내합니다.",
  },
  "tax/itin-ssn": {
    title: "미국 SSN과 ITIN 차이",
    description:
      "미국 사회보장번호(SSN)와 세금용 ITIN의 차이, 누가 무엇을 쓰는지, 취업·은행·세금보고에서의 역할을 비교합니다.",
  },
  "tax/estimated-taxes": {
    title: "미국 예상세(Estimated tax) 내는 방법",
    description:
      "프리랜서·1099·부업처럼 원천징수가 적을 때 미국 분기 Estimated tax를 내는 이유와 Form 1040-ES·납부 방법을 정리했습니다.",
  },
  "tax/state-taxes": {
    title: "미국 주 소득세·판매세 기본",
    description:
      "연방세와 별도로 내는 미국 주 소득세·판매세 개념과 거주 주 세금보고 창구를 찾는 방법을 안내합니다.",
  },
  "tax/fbar-foreign": {
    title: "미국 FBAR·해외금융계좌 세금보고",
    description:
      "한국 계좌·해외금융계좌 보고(FBAR), FATCA Form 8938, 한국 소득·외국납부세액공제 입문을 정리했습니다.",
  },
  "immigration/uscis-account": {
    title: "미국 USCIS 계정·케이스 조회",
    description:
      "myUSCIS 계정 만들기, Receipt Number로 케이스 상태 보기, 주소 변경·문서 다운로드 등 이민국 온라인 시스템 사용법입니다.",
  },
  "immigration/biometrics-interview": {
    title: "미국 이민국 지문·인터뷰 준비",
    description:
      "미국 이민국 지문·사진(바이오메트릭스) 예약 통지, 인터뷰 준비물, 일정 변경·연락 방법을 정리했습니다.",
  },
  "immigration/common-forms": {
    title: "미국 USCIS 자주 쓰는 양식 안내",
    description:
      "I-90, I-765, I-140, I-485, I-751, N-400 등 한국인이 자주 접하는 미국 이민국 양식이 무엇을 위한 것인지 구분합니다.",
  },
  "immigration/naturalization-n400": {
    title: "미국 귀화·시민권 N-400 신청 개요",
    description:
      "영주권자가 미국 시민권을 신청할 때 보는 N-400의 큰 흐름, 준비 개념, 승인 후 SSA 기록 업데이트까지 안내합니다.",
  },
  "immigration/employment-green-card": {
    title: "미국 취업 이민 EB-3 영주권 개요",
    description:
      "고용주 스폰서 미국 영주권(특히 EB-3)의 큰 흐름과 회사가 하는 일·직원이 확인할 일, 사기 주의사항을 정리했습니다.",
  },
  "immigration/ead-renewal": {
    title: "미국 EAD 취업허가증 갱신 방법",
    description:
      "Form I-765로 미국 EAD(Employment Authorization Document)를 갱신·재발급할 때 시기, 자동연장, 분실 대처를 안내합니다.",
  },
  "immigration/family-green-card": {
    title: "미국 가족 초청 영주권 신청 개요",
    description:
      "시민·영주권자 가족이 스폰서하는 미국 영주권의 큰 흐름(청원·대기·신분조정/영사 수속)과 사기 주의를 정리했습니다.",
  },
  "immigration/work-visa-long-stay": {
    title: "미국 직장 비자·장기체류 안내",
    description:
      "영주권이 아니라 직장·파견·주재원 등으로 미국에 오래 머무를 때 쓰는 비이민 취업 비자의 큰 그림을 정리했습니다.",
  },
  "immigration/f1-opt": {
    title: "미국 유학생 F-1·OPT 안내",
    description:
      "미국 F-1 유지, CPT/OPT 개념, SEVP·학교 DSO 창구를 찾는 입문 안내입니다. 개별 승인은 학교·전문가와 확인하세요.",
  },
  "immigration/i94-travel": {
    title: "미국 I-94 조회·여행·동반배우자 근로",
    description:
      "미국 I-94 조회·체류 만료, 해외 여행 전 확인할 점, H-4·L-2 등 동반 배우자의 취업허가(EAD) 개념을 정리했습니다.",
  },
  "immigration/ice-rights": {
    title: "미국 ICE 단속 시 기본 안내·사기 주의",
    description:
      "ICE가 USCIS와 어떻게 다른지, 사칭 사기, 마주쳤을 때 흔히 안내되는 기본 권리와 법률구조 공식 창구를 정리했습니다.",
  },
  "job/resume-interview": {
    title: "미국 이력서·면접 준비 방법",
    description:
      "미국 Resume에 넣지 말아야 할 것, 성과 bullet 쓰는 법, STAR 면접 준비, 지원 전 근로 허가 확인을 안내합니다.",
  },
  "job/work-documents": {
    title: "미국 입사 서류 I-9·W-4·SSN",
    description:
      "미국 입사 시 Form I-9 고용 자격 확인, W-4 원천징수, SSN·Direct deposit까지 온보딩 첫 주에 필요한 서류를 정리했습니다.",
  },
  "job/everyday-jobs": {
    title: "미국 식당·네일·창고 취업 방법",
    description:
      "미국 이민 초기에 많이 시작하는 식당·네일·창고·돌봄·청소·한인 업소 일을 구하는 현실적인 경로와 주의점을 정리했습니다.",
  },
  "job/home-care": {
    title: "미국 홈케어·돌봄 일자리 구하기",
    description:
      "미국에서 어르신을 돌보는 Companion care·Home care·HHA 일자리 구하는 법, 에이전시 지원, 신청 시 챙길 점을 안내합니다.",
  },
  "job/small-business": {
    title: "미국 스몰 비즈니스 시작 방법",
    description:
      "미국에서 청소·반찬·돌봄·네일 등 개인 사업을 시작할 때 필요한 EIN·허가·세금 기본과 SBA·SBDC 지원을 찾는 방법입니다.",
  },
  "job/job-search": {
    title: "미국 온라인 구직·채용 공고 검색",
    description:
      "USA.gov·CareerOneStop·Indeed 등에서 미국 채용 공고를 찾고, 지원 전 Work authorization·사기 공고를 걸러내는 방법입니다.",
  },
  "job/wage-scams": {
    title: "미국 임금 체불·취업 사기 신고",
    description:
      "미국 선입금·가짜 채용·임금 체불 패턴과 Worker.gov, 연방 Wage and Hour, 주 기관 등 공식 신고 창구를 안내합니다.",
  },
  "job/workplace-injury": {
    title: "미국 산재·직장 부상 대처",
    description:
      "미국에서 일하다 다쳤을 때 보고·기록·Workers’ compensation(산재보험) 창구를 찾는 기본 순서입니다.",
  },
  "job/unemployment": {
    title: "미국 실업급여 신청 방법",
    description:
      "해고·근무 시간 축소 후 미국 주 실업보험(Unemployment Insurance) 신청 입구, 준비물, 비자·체류와 겹칠 때 확인할 점입니다.",
  },
  "job/office-linkedin": {
    title: "미국 오피스·LinkedIn 구직 방법",
    description:
      "미국에서 오피스·원격·하이브리드 공고를 볼 때 LinkedIn·영문 Resume·네트워킹·스폰서 질문의 기본 순서를 정리했습니다.",
  },
  "job/work-authorization": {
    title: "미국 신분·EAD별 합법 근로 확인",
    description:
      "시민·영주권·EAD·학생 OPT·동반 배우자 등 신분별로 미국에서 합법적으로 일할 수 있는지 확인하는 체크리스트입니다.",
  },
  "job/workplace-discrimination": {
    title: "미국 직장 차별·괴롭힘 신고",
    description:
      "미국에서 인종·성별·출신국·장애 차별, 성희롱·괴롭힘이 있을 때 EEOC·DOJ IER·Legal aid로 가는 입문 경로입니다.",
  },
  "housing/rent-apartment": {
    title: "미국 아파트 렌트·임대 방법",
    description:
      "미국 아파트 구하기부터 지원서, 크레딧·소득 심사, 보증금, 계약(Lease) 체크포인트까지 기본 흐름입니다.",
  },
  "housing/utilities-setup": {
    title: "미국 전기·가스·인터넷 신청",
    description:
      "미국 입주일에 맞춰 전기·가스·수도·인터넷·쓰레기 수거를 개통하는 순서와 체크리스트입니다.",
  },
  "housing/security-deposit": {
    title: "미국 아파트 보증금 돌려받는 방법",
    description:
      "미국 입주 시 내는 보증금이 어디에 쓰이고, 퇴거 후 돌려받는 절차·공제 사유를 정리했습니다.",
  },
  "housing/move-in-out": {
    title: "미국 아파트 입주·퇴거 체크리스트",
    description:
      "미국 이사 당일 전후로 할 일: 열쇠, 유틸리티, 주소 변경, 청소, 보증금까지 한곳에 정리했습니다.",
  },
  "housing/rental-scams": {
    title: "미국 렌트 사기 주의사항",
    description:
      "미국에서 너무 싼 매물, 만나기 전 송금 요구, 가짜 임대인 등 초보자가 자주 겪는 임대 사기 유형과 대처입니다.",
  },
  "housing/lease-basics": {
    title: "미국 아파트 리스(임대차) 계약 읽는 법",
    description:
      "미국 Lease에서 월세·기간·해지·펫·게스트·수리 책임 등 서명 전에 꼭 볼 조항을 한국어로 정리했습니다.",
  },
  "housing/roommate": {
    title: "미국 룸메이트·서브리스 주의점",
    description:
      "미국에서 룸메이트와 살 때 월세 분담·Lease 명의, 서브리스(전대) 허가, 분쟁을 줄이는 기본 약속을 안내합니다.",
  },
  "housing/renters-insurance": {
    title: "미국 세입자 보험(Renters insurance)",
    description:
      "미국 임대인이 요구하는 Renters insurance가 무엇인지, 보통 무엇을 보장하는지, 가입·증서 제출 시 확인할 점입니다.",
  },
  "housing/buy-home": {
    title: "미국 집 구입·모기지 기초",
    description:
      "미국에서 렌트에서 구매로 넘어갈 때 보는 서류, Pre-approval, 다운페이, Closing, 검사 순서를 정리했습니다.",
  },
  "housing/first-time-buyer-help": {
    title: "미국 첫 주택 구매 지원 프로그램",
    description:
      "미국 첫 주택 구매자용 FHA·다운페이 보조·주·시 프로그램·HUD 주택 상담을 찾는 입문 안내입니다.",
  },
  "housing/eviction-landlord": {
    title: "미국 퇴거·집주인 분쟁 대처",
    description:
      "미국 연체·퇴거(Eviction) 통지, 수리 불이행, 보증금 분쟁 시 흔한 절차와 공식 도움 창구를 정리했습니다.",
  },
  "housing/senior-housing-55": {
    title: "미국 55세 이상 시니어 주거 안내",
    description:
      "미국 55+ Active Adult, Independent Living, CCRC 등 시니어 커뮤니티 종류와 비용·계약 체크포인트를 정리했습니다.",
  },
  "housing/senior-housing-low-income": {
    title: "미국 저소득 시니어 주택·Section 8",
    description:
      "미국 HUD 시니어 주택, Public Housing, Housing Choice Voucher(Section 8), 주·지방 고령자 렌트 지원을 안내합니다.",
  },
};

export function getGuideSeo(category: string, slug: string): SeoCopy | undefined {
  return guideSeo[`${category}/${slug}`];
}

export function getCategorySeo(slug: string): SeoCopy | undefined {
  return categorySeo[slug];
}

export function stateSeoTitle(nameKo: string, seattle: boolean): string {
  return seattle
    ? `${nameKo}·시애틀 운전면허·DMV 가이드`
    : `${nameKo} 운전면허·DMV 가이드`;
}

export function stateSeoDescription(nameKo: string, summary: string): string {
  return `미국 ${nameKo} 운전면허·차량 등록·DMV 공식 안내. ${summary}`;
}

export function doctorRegionSeoTitle(nameKo: string): string {
  return `${nameKo} 한인 의사·한국어 병원 찾기`;
}

export function doctorRegionSeoDescription(
  nameKo: string,
  summary: string,
): string {
  return `미국 ${nameKo}에서 한인 의사·한국어 병원·통역을 찾는 방법. ${summary}`;
}
