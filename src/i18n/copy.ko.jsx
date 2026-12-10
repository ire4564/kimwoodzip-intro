import { insightsMeta } from '../data/insights.js'
import { terms } from '../data/pricing.js'
import {
  homePhotos,
  inquiryChecklist,
  pricingBasis,
  processSteps,
  productionLeadTime,
  profile,
  targets,
} from '../data/profile.js'

// 한국어 사이트 문구 (기존 화면과 동일)
export function createKoCopy({ i, f, account }) {
  const [y, m, d] = insightsMeta.collectedAt.split('-')

  return {
    htmlLang: 'ko',
    languageName: '한국어',
    nav: {
      label: '주요 메뉴',
      items: [
        { href: '#about', label: '타깃' },
        { href: '#showcase', label: '콘텐츠' },
        { href: '#metrics', label: '지표' },
        { href: '#rates', label: '조건' },
        { href: '#calculator', label: '계산기' },
        { href: '#process', label: '진행 절차' },
        { href: '#contact', label: '문의' },
      ],
    },
    hero: {
      introLines: profile.introLines,
      introSub: profile.introSub,
      photos: homePhotos,
      photoCaption: 'WOOD · HOME CAFÉ · NEWLYWED',
      cardLabel: '계정 기본 정보',
      stats: [
        { label: '팔로워', value: f.num(i.followers), unit: '명' },
        { label: '비팔로워 조회', value: f.pct(i.nonFollowerViewShare, 0), unit: '' },
        { label: '릴스 평균 도달', value: f.approx(i.reachMean), unit: '명', sub: `중앙 ${f.approx(i.reachMedian)}명` },
        {
          label: `${f.compact(i.bigReach)}+ 도달 릴스`,
          value: `${i.reelsAboveBigReach} / ${i.reelCount}`,
          unit: '개',
        },
      ],
      meta: ({ days, months }) =>
        `${account.y}.${account.m}.${account.d} 개설 · 운영 ${days}일째(약 ${months}개월) · 게시물 ${profile.posts}개 · ${profile.postingFrequency}`,
      actions: { calculator: '광고비 계산하기', contact: '캠페인 문의' },
      slider: {
        prev: '이전 사진',
        next: '다음 사진',
        bullet: '{{index}}번째 사진 보기',
      },
    },
    audience: {
      eyebrow: 'Audience',
      title: '이런 분들이 보고 있어요',
      desc: '5평 거실 서재에서 함께 사는 신혼부부의 일상으로, 신혼생활과 작은 집 꾸미기가 궁금한 2030에게 닿습니다.',
      targets,
      info: [
        { label: '주요 카테고리', value: profile.categories.join(' · ') },
        { label: '주요 팔로워', value: profile.audience },
        {
          label: '평균 게시 빈도',
          value: `${profile.postingFrequency} (${profile.postingFormats})`,
        },
      ],
    },
    metrics: {
      eyebrow: 'Performance',
      title: '핵심 계정 지표',
      desc: `Instagram 인사이트 기준 · ${y}.${m}.${d} 수집`,
      summary: (
        <>
          최근 {i.reelCount}개 릴스 중 {i.reelsAboveTwiceFollowers}개가 팔로워 수의 2배 이상,{' '}
          {i.reelsAboveBigReach}개가 {f.compact(i.bigReach)} 명 이상에게 도달했고 평균 도달은 약{' '}
          {f.approx(i.reachMean)}명(중앙 약 {f.approx(i.reachMedian)}명)입니다. 최근 90일 계정 전체 조회수의{' '}
          <strong>{f.pct(i.nonFollowerViewShare, 0)}가 비팔로워</strong>에게서 발생해 신규 잠재고객 도달력이
          확인됩니다.
        </>
      ),
      reelsLabel: insightsMeta.reelsLabel,
      reelsNote: i.promoCount > 0 ? `홍보 콘텐츠 ${i.promoCount}개 포함` : '',
      accountLabel: insightsMeta.accountLabel,
      reelCards: [
        {
          label: '평균 도달',
          value: `약 ${f.approx(i.reachMean)}`,
          unit: '명',
          sub: `중앙 약 ${f.approx(i.reachMedian)}명 · 팔로워 수의 약 ${i.reachMeanMultiple.toFixed(1)}배`,
          tone: 'strong',
        },
        {
          label: '팔로워 2배 이상 도달',
          value: `${i.reelsAboveTwiceFollowers} / ${i.reelCount}`,
          unit: '개',
          sub: `${f.compact(i.bigReach)} 명 이상 ${i.reelsAboveBigReach}개 · 최고 ${f.num(i.reachMax)}명`,
          tone: 'strong',
        },
        {
          label: '평균 조회수',
          value: f.num(i.viewsMean),
          unit: '회',
          sub: `중앙 ${f.num(i.viewsMedian)}회 · 최고 ${f.num(i.viewsMax)}회`,
        },
        {
          label: '평균 참여율',
          value: f.pct(i.engagementRate),
          sub: `도달 대비 좋아요 · 댓글 · 저장 · 공유 ${f.num(i.interactions)}건`,
        },
        { label: '공유율', value: f.pct(i.shareRate), sub: `최고 ${f.pct(i.shareRateMax)}` },
        { label: '저장률', value: f.pct(i.saveRate), sub: `최고 ${f.pct(i.saveRateMax)}` },
      ],
      accountCards: [
        { label: '팔로워', value: f.num(i.followers), unit: '명' },
        {
          label: '비팔로워 조회 비중',
          value: f.pct(i.nonFollowerViewShare, 0),
          sub: `전체 조회수 ${f.compact(i.accountViews)}회`,
          tone: 'strong',
        },
        {
          label: '비팔로워 반응 비중',
          value: f.pct(i.nonFollowerInteractionShare, 1),
          sub: `전체 반응 ${f.compact(i.accountInteractions)}건`,
        },
        {
          label: '프로필 방문률',
          value: f.pct(i.profileVisitRate),
          sub: `도달 ${f.compact(i.reachedAccounts)}명 중 ${f.num(i.profileVisits)}회 방문`,
        },
        {
          label: '링크 클릭률',
          value: f.pct(i.linkPerVisitRate),
          sub: `프로필 방문 대비 · ${f.num(i.linkTaps)}회 클릭`,
        },
      ],
      promo: {
        eyebrow: 'Sponsored Content',
        title: '광고 표기 콘텐츠에서도 반응이 이어져요',
        body: (
          <>
            최근 홍보 콘텐츠 {i.promoContentCount}건의 평균 참여율은 <strong>{f.pct(i.promoRate)}</strong>
            이며, 콘텐츠별로 {f.pct(i.promoRateMin, 1)}~{f.pct(i.promoRateMax, 1)} 범위로 나타났습니다. 일반
            콘텐츠 평균({f.pct(i.organicSimpleRate)})에는 수만 명에게 도달한 바이럴 릴스가 포함되어 있으며,
            홍보 콘텐츠 중에서는 제품을 실제 생활 공간에서 자세히 보여준 피드 게시물의 반응이 상대적으로
            높았습니다.
          </>
        ),
        compare: [
          { label: `홍보 콘텐츠 ${i.promoContentCount}건 평균`, value: f.pct(i.promoRate) },
          { label: `일반 콘텐츠 ${i.organicCount}건 평균`, value: f.pct(i.organicSimpleRate) },
        ],
        stats: [
          { label: '평균 조회수', value: `${f.num(i.promoAverages.views)}회` },
          { label: '평균 조회한 사람', value: `${f.num(i.promoAverages.reach)}명` },
          { label: '좋아요율', value: f.pct(i.promoAverages.likeRate) },
          { label: '댓글률', value: f.pct(i.promoAverages.commentRate) },
          { label: '저장률', value: f.pct(i.promoAverages.saveRate) },
          { label: '공유율', value: f.pct(i.promoAverages.shareRate) },
          { label: '평균 시청시간', value: `${i.promoAverages.watchSeconds}초` },
        ],
      },
      footnotes: [
        `최근 ${i.reelCount}개 릴스의 도달은 ${f.num(i.reachMin)}명부터 ${f.num(i.reachMax)}명까지 콘텐츠별 편차가 커서(중앙 도달 약 ${f.approx(i.reachMedian)}명), 평균 도달이 콘텐츠 1건의 도달을 보장하지는 않습니다.`,
        `참여율 · 저장률 · 공유율은 최근 ${i.reelCount}개 릴스의 전체 반응을 전체 도달로 나눈 값입니다.`,
        '콘텐츠별 링크 클릭 데이터는 제공되지 않아 링크 클릭률은 계정 전체 기준입니다.',
        `홍보 콘텐츠 지표는 ${i.promoContentCount}건 각 비율의 단순 평균이며, 일반 콘텐츠 평균도 최근 릴스 중 홍보 콘텐츠를 제외한 ${i.organicCount}건의 단순 평균으로 같은 방식으로 비교했습니다.`,
        '브랜드 광고로 별도 집행되어 도달 대부분이 유료 노출인 콘텐츠는 도달 · 참여율이 왜곡되어 최근 릴스와 홍보 콘텐츠 평균에서 모두 제외했습니다.',
      ],
    },
    showcase: {
      eyebrow: 'Portfolio',
      title: '대표 콘텐츠',
      desc: '조회수가 크게 터진 릴스와 반응이 좋았던 릴스입니다. 협업 콘텐츠도 이 정도 퀄리티로 제작합니다.',
      statLabels: { reach: '도달', shares: '공유', saves: '저장', comments: '댓글' },
      formatViews: (v) => `조회 ${f.compact(v)}`,
      formatNum: (v) => (v >= 10000 ? f.compact(v) : f.num(v)),
      soundOn: '소리 켜기',
      soundOff: '소리 끄기',
      linkLabel: '인스타그램에서 보기',
      note: '영상을 누르면 소리가 켜집니다 · 수치는 Instagram 인사이트 2026.12.10 확인 기준',
      lineLabels: { about: '내용', viral: '바이럴' },
      items: {
        Ded8TTKN6KC: { tag: '홈카페', title: '신혼부부의 연휴 홈카페, 먼작귀 쿠키', about: '캐릭터 쿠키를 굽는 신혼부부의 홈카페', viral: '인기 캐릭터와 홈카페 감성의 조합' },
        DgLtwHoh2Cz: { tag: '크리스마스 리빙', title: '다이소 채반으로 크리스마스 트리 즐기기', about: '채반으로 트리 조명 연출 (트리 홍보 곁들임)', viral: '크리스마스 트리 비주얼 후킹' },
        Dfhfyq3t2wp: { tag: '인테리어', title: '원목 식탁 사기 전에 꼭 볼 것', about: '실제 거실에서 보여주는 원목 식탁 고르는 법', viral: '가구 구매 전 저장해 두는 정보형 꿀팁' },
        De9R2fltCAF: { tag: '거실 서재화', title: '소파 대신 의자, 거실 서재화', about: '긴 원목 테이블로 거실을 서재처럼 꾸미기', viral: '공간 고민을 푸는 저장각 인테리어 팁' },
        Df9Rb5dtmus: { tag: '리빙 × 테크', title: '리빙 + 개발자 결합 콘텐츠', about: '리빙 · 개발자 페르소나의 일상 속 AI 활용법', viral: "'내 글씨로 폰트 만들기'로 AI 활용법 전달" },
      },
    },
    strengths: {
      eyebrow: 'Strengths',
      title: '콘텐츠 강점',
      quote: (
        <>
          새로운 잠재고객에게 닿고, 광고 표기 후에도 반응이 이어지는 콘텐츠를 만듭니다.
          <br />
          인테리어 · 생활용품 제품을 실제 생활 공간에서 소개하는 캠페인에 적합합니다.
        </>
      ),
      items: [
        {
          title: '팔로워 밖으로 넓어지는 도달',
          stat: `${i.reelsAboveTwiceFollowers} / ${i.reelCount}`,
          desc: `최근 ${i.reelCount}개 릴스 중 ${i.reelsAboveTwiceFollowers}개가 팔로워 수의 2배 이상 도달했습니다.`,
        },
        {
          title: '광고 표기 후에도 이어지는 반응',
          stat: f.pct(i.promoRate),
          desc: `최근 홍보 콘텐츠 ${i.promoContentCount}건의 평균 참여율이며, 콘텐츠별 최고 ${f.pct(i.promoRateMax, 1)}까지 나타났습니다.`,
        },
        {
          title: '구매 고려로 이어지는 저장',
          stat: f.pct(i.saveRate),
          desc: `최근 ${i.reelCount}개 릴스의 도달 대비 저장률이며, 정보성이 높은 콘텐츠에서는 최고 ${f.pct(i.saveRateMax, 1)}까지 나타났습니다.`,
        },
        {
          title: '생활 공간 속 자연스러운 노출',
          stat: 'Real Home',
          desc: '실제 사용 장면을 담아 광고보다 일상에 가까운 톤으로 제품을 보여줍니다.',
        },
      ],
    },
    rateCard: {
      eyebrow: 'Terms',
      title: '진행 조건 및 안내',
      desc: '상품 단가와 추가 옵션 비용은 아래 광고비 계산기에서 확인할 수 있어요.',
      termsTitle: '진행 조건',
      terms,
      notesTitle: '추가 비용 안내',
      notes: [
        '메타 광고 소재 · 상세페이지 · 자사몰 활용은 2개월까지 무료이며, 이후 1개월마다 30,000원(테크(AI)는 50,000원)이 추가됩니다.',
        '클린본 · 재게시 · 급행 제작처럼 비율로 표시된 옵션은 적용 대상 상품의 단가 합계를 기준으로 합니다.',
        '피드 · 스레드는 이미지 5장까지 기본 포함이며, 6~10장은 콘텐츠 1건당 30,000원이 추가됩니다.',
      ],
    },
    rationale: {
      eyebrow: 'Pricing Basis',
      title: '단가 산정 근거',
      text: pricingBasis,
      reasons: [
        `최근 ${i.reelCount}개 릴스 중 ${i.reelsAboveBigReach}개가 ${f.compact(i.bigReach)} 명 이상에게 도달했고, 최고 도달은 ${f.compact(i.reachMax)} 명입니다.`,
        `최근 ${i.reelCount}개 릴스 중 ${i.reelsAboveTwiceFollowers}개가 팔로워 수의 2배 이상 도달했습니다.`,
        `최근 90일 조회수의 ${f.pct(i.nonFollowerViewShare, 0)}가 비팔로워에게서 발생했습니다.`,
        `광고 표기 콘텐츠 ${i.promoContentCount}건도 평균 참여율 ${f.pct(i.promoRate)}(콘텐츠별 ${f.pct(i.promoRateMin, 1)}~${f.pct(i.promoRateMax, 1)})의 반응을 보였습니다.`,
        '계정 주제와 인테리어 · 생활용품 광고의 적합도가 높습니다.',
      ],
    },
    calculator: {
      eyebrow: 'Estimate',
      title: '광고비 계산기',
      desc: '원하는 상품과 옵션을 선택하면 예상 집행 광고비가 바로 계산됩니다.',
      steps: {
        category: '광고 제품 카테고리',
        categoryHint: '카테고리에 따라 상품 단가가 달라져요.',
        products: '광고 상품 선택',
        productsHint: '여러 상품을 함께 선택하거나 수량을 조절할 수 있어요.',
        retention: '콘텐츠 유지 기간',
        extras: '추가 옵션',
      },
      packageDiscount: (pct) => `${pct}% 할인`,
      availableWith: (appliesTo) =>
        appliesTo.includes('images')
          ? '피드 · 스레드 · 릴스 선택 시 가능'
          : '릴스가 포함된 상품 선택 시 가능',
      imageTier: {
        label: (name) => `${name} 이미지 장수`,
        base: '5장까지',
        baseNote: '추가 없음',
        extra: '6~10장',
      },
      monthsLabel: (name) => `${name} 기간`,
      quantity: (name) => `${name} 수량`,
      decrease: (name) => `${name} 수량 줄이기`,
      increase: (name) => `${name} 수량 늘리기`,
      summary: {
        title: '예상 견적',
        reset: '초기화',
        suggest: (name, saving) => `${name}로 바꾸면 ${saving} 할인돼요.`,
        suggestAction: '패키지로 바꾸기',
        negotiable: '별도 협의',
        totalLabel: '예상 광고비 · 부가세 포함',
        negotiableNote: (count) => `별도 협의 항목 ${count}건의 비용은 제외된 금액입니다.`,
        rangeNote: '범위 단가는 촬영 난이도와 요청 범위에 따라 협의 후 확정됩니다.',
        mail: '이 견적으로 이메일 문의',
        copy: '견적 내용 복사 (DM용)',
        copied: '복사했어요 ✓',
        copyFallback: '아래 견적 내용을 복사해주세요.',
        emptyLines: ['광고 상품을 선택하면', '예상 광고비가 여기에 표시됩니다.'],
        disclaimer:
          '계산 결과는 참고용 예상 금액이며, 캠페인 범위와 일정에 따라 최종 견적이 달라질 수 있습니다.',
      },
      bar: { label: '예상 광고비', open: '견적 보기' },
    },
    process: {
      eyebrow: 'Process',
      title: '진행 절차',
      desc: '일반적으로 제품 수령 후 아래 기간의 제작 기간이 필요합니다.',
      leadTimes: productionLeadTime,
      stepLabel: (index) => `STEP ${index}`,
      steps: processSteps,
    },
    contact: {
      eyebrow: 'Contact',
      title: '캠페인 문의',
      desc: '아래 내용을 포함해 인스타그램 DM 또는 이메일로 문의 부탁드립니다.',
      dm: `Instagram DM @${profile.handle}`,
      checklist: inquiryChecklist,
    },
    quote: {
      heading: `[@${profile.handle} 광고 견적 문의]`,
      category: (label) => `■ 카테고리: ${label}`,
      selected: '■ 선택 항목',
      negotiableHeading: '■ 별도 협의 항목',
      total: (range) => `■ 예상 광고비 (부가세 포함): ${range}`,
      negotiableNote: '  ※ 별도 협의 항목 비용은 제외된 금액입니다.',
      rangeNote: '  ※ 범위 단가는 촬영 난이도와 요청 범위에 따라 협의 후 확정됩니다.',
      campaignHeading: '■ 캠페인 정보',
      campaignFields: [
        '- 브랜드명 / 담당자명: ',
        '- 제품명 / 제품 링크: ',
        '- 희망 업로드 일정: ',
        '- 캠페인 주요 내용 및 필수 요청사항: ',
        '- 제품 제공 및 배송 조건: ',
      ],
      retentionLabel: (label) => `콘텐츠 유지 기간 ${label}`,
      months: (n) => `${n}개월`,
      imageExtra: (name) => `${name} 6~10장 추가`,
      mailSubject: `[광고 문의] @${profile.handle} 캠페인 견적`,
    },
  }
}
