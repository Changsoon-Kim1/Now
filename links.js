// 포털에 표시할 바로가기 목록입니다.
// 새 항목을 추가하려면 아래 배열에 { ... } 블록을 하나 복사해 넣고 값을 바꾸세요.
//   title : 카드 제목
//   url   : 이동할 주소
//   desc  : 짧은 설명 (선택)
//   icon  : 이모지 하나 (선택)
//   group : 묶음 이름. 같은 group끼리 한 섹션에 모입니다.
window.PORTAL_LINKS = [
  // ── GitHub Pages ─────────────────────────────
  {
    title: "GPSTracker",
    url: "https://changsoon-kim1.github.io/GPSTracker/",
    desc: "GPS 위치 기록",
    icon: "🗺️",
    group: "GitHub Pages",
  },
  {
    title: "TravelPlan",
    url: "https://changsoon-kim1.github.io/TravelPlan/",
    desc: "여행 계획",
    icon: "✈️",
    group: "GitHub Pages",
  },

  // ── Claude Artifacts ─────────────────────────
  {
    title: "증여·상속 기록",
    url: "https://claude.ai/artifact/YBTRL3QYXAEJBmHixPLDfD",
    icon: "📜",
    group: "Claude Artifacts",
  },
  {
    title: "부모님 자산 관리",
    url: "https://claude.ai/artifact/UnJ95hoSbytudqJMTdh7ow",
    icon: "🏦",
    group: "Claude Artifacts",
  },
  {
    title: "History Zoom",
    url: "https://claude.ai/artifact/PX8oJyCgxugk8Kwr1JEcpW",
    icon: "🕰️",
    group: "Claude Artifacts",
  },
  {
    title: "경조사 장부",
    url: "https://claude.ai/artifact/3Z1p1WXDwSFfmKXRWaqVyr",
    desc: "낸·받은 경조사 기록",
    icon: "📒",
    group: "Claude Artifacts",
  },
  {
    title: "책과 영화 기록",
    url: "https://claude.ai/artifact/42h7737swJehA7rTJmVaV5",
    desc: "읽은 책·본 영화 기록",
    icon: "🎬",
    group: "Claude Artifacts",
  },
  {
    title: "퇴직연금 인출 시뮬레이터",
    url: "https://claude.ai/artifact/6z3XqP8RdP98xpDXErN2cN",
    desc: "퇴직연금 인출 계획 시뮬레이션",
    icon: "💰",
    group: "Claude Artifacts",
  },
  {
    title: "2026 금융소득 계산기",
    url: "https://claude.ai/artifact/N74ZgsvZkkCmtT419V67jZ",
    desc: "금융소득 종합과세 계산",
    icon: "🧮",
    group: "Claude Artifacts",
  },
  {
    title: "카드 소비 이력",
    url: "https://claude.ai/artifact/Qso6WcMhUAyVcJsV5mWLQe",
    desc: "카드 사용 내역·가계부",
    icon: "💳",
    group: "Claude Artifacts",
  },
  {
    title: "건강 이력 관리",
    url: "https://claude.ai/artifact/LtgfyNzTMVseNZZBtC89oG",
    desc: "건강 이력 기록",
    icon: "🩺",
    group: "Claude Artifacts",
  },

  // ── Atlassian ────────────────────────────────
  {
    title: "Confluence",
    url: "https://flsoon.atlassian.net/wiki",
    desc: "문서·위키",
    icon: "📘",
    group: "Atlassian",
  },
  {
    title: "Jira",
    url: "https://flsoon.atlassian.net/jira",
    desc: "업무·이슈 관리",
    icon: "✅",
    group: "Atlassian",
  },
];
