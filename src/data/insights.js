// Instagram 인사이트 원본 데이터
// 출처: Instagram 웹 인사이트 (게시물별 인사이트 + 프로페셔널 대시보드 최근 90일), 2026-12-03 확인
// 새 인사이트를 받으면 이 파일의 숫자만 바꾸면 지표 · 근거 문구가 자동으로 다시 계산됩니다.

export const insightsMeta = {
  collectedAt: '2026-12-10',
  reelsLabel: '최근 20개 릴스',
  accountLabel: '계정 전체 · 최근 90일',
}

// 최근 20개 릴스 (1 = 최신, 2026-11-04 ~ 2026-12-02 게시, 약 한 달)
// reach: 조회한 계정 수 · views: 조회수 · visits: 프로필 활동 · promo: 홍보(광고 표기) 콘텐츠
// 광고비를 집행해 도달 대부분이 유료 노출인 릴스(11/18 · 11/19 · 11/23 게시 3건)는 도달이 왜곡되므로 제외했습니다.
// 인스타그램이 '만' 단위로만 보여주는 값(17.4만 등)은 그 값을 그대로 옮겼습니다.
export const recentReels = [
  { no: 1, reach: 23000, views: 30000, likes: 177, comments: 60, saves: 356, shares: 62, visits: 66 },
  { no: 2, reach: 10000, views: 13000, likes: 111, comments: 3, saves: 124, shares: 38, visits: 46 },
  { no: 3, reach: 6209, views: 8339, likes: 60, comments: 351, saves: 254, shares: 73, visits: 69 },
  { no: 4, reach: 9244, views: 10000, likes: 126, comments: 7, saves: 45, shares: 9, visits: 6 },
  { no: 5, reach: 174000, views: 204000, likes: 5771, comments: 10, saves: 1703, shares: 3516, visits: 18 },
  { no: 6, reach: 24000, views: 32000, likes: 258, comments: 1720, saves: 1346, shares: 380, visits: 587 },
  { no: 7, reach: 4003, views: 4793, likes: 44, comments: 7, saves: 18, shares: 18, visits: 2, promo: true },
  { no: 8, reach: 4269, views: 5295, likes: 34, comments: 23, saves: 20, shares: 1, visits: 4 },
  { no: 9, reach: 43000, views: 52000, likes: 529, comments: 2267, saves: 2230, shares: 716, visits: 606 },
  { no: 10, reach: 5239, views: 6331, likes: 47, comments: 6, saves: 27, shares: 8, visits: 3 },
  { no: 11, reach: 91000, views: 108000, likes: 2886, comments: 15, saves: 1915, shares: 1952, visits: 35 },
  { no: 12, reach: 197000, views: 236000, likes: 6475, comments: 45, saves: 4476, shares: 4120, visits: 119 },
  { no: 13, reach: 3589, views: 4305, likes: 27, comments: 8, saves: 30, shares: 7, visits: 3 },
  { no: 14, reach: 5485, views: 7064, likes: 55, comments: 68, saves: 102, shares: 42, visits: 5 },
  { no: 15, reach: 77000, views: 115000, likes: 284, comments: 20, saves: 545, shares: 305, visits: 89 },
  { no: 16, reach: 57000, views: 70000, likes: 1338, comments: 852, saves: 1573, shares: 1098, visits: 232 },
  { no: 17, reach: 58000, views: 71000, likes: 2558, comments: 665, saves: 1832, shares: 1259, visits: 199 },
  { no: 18, reach: 6304, views: 7673, likes: 34, comments: 50, saves: 50, shares: 37, visits: 12 },
  { no: 19, reach: 20000, views: 25000, likes: 200, comments: 538, saves: 750, shares: 273, visits: 155 },
  { no: 20, reach: 1053, views: 1335, likes: 4, comments: 0, saves: 1, shares: 5, visits: 0 },
]

// 계정 전체 (최근 90일, 2026-12-10 확인) · 릴스 20개는 2026-12-03 확인 값
export const accountInsights = {
  followers: 5390,
  views: 2079000,
  nonFollowerViewShare: 0.949,
  reachedAccounts: 1145000,
  interactions: 142000,
  nonFollowerInteractionShare: 0.774,
  profileVisits: 26000,
  linkTaps: 4444,
}

// 홍보(광고 표기) 콘텐츠 7건 (2026-08-09 ~ 2026-11-24 게시, #광고 · #협찬 · 제품 제공 표기)
// 각 콘텐츠 비율의 단순 평균을 사용합니다. (도달이 큰 콘텐츠 1건에 끌려가지 않도록)
// engagementRate = 공유율 + 좋아요율 + 저장률 + 댓글률 (리포스트 제외)
// 브랜드 광고로 별도 집행되어 도달 대부분이 유료 노출인 콘텐츠 6건은 참여율이 왜곡되므로 제외했습니다.
// 9/8 게시물 1건은 보관 처리되어 11/19 확인 값을 그대로 사용했습니다.
// 공개 페이지 번들에 포함되므로 브랜드명은 넣지 않고 참여율만 기록합니다.
export const promoContents = [
  { engagementRate: 0.0202 },
  { engagementRate: 0.0131 },
  { engagementRate: 0.0198 },
  { engagementRate: 0.0165 },
  { engagementRate: 0.0427 },
  { engagementRate: 0.0211 },
  { engagementRate: 0.0414 },
]

// watchSeconds: 앱 인사이트 기준 평균 시청 시간 약 9초 (2026-11-19 계정 주인 확인)
export const promoAverages = {
  views: 2104,
  reach: 1659,
  likeRate: 0.0172,
  saveRate: 0.0029,
  commentRate: 0.0037,
  shareRate: 0.0012,
  watchSeconds: 9,
}
