// 시안용 예시 데이터입니다. 실제 내용으로 바꿔 넣으면 화면에 그대로 반영돼요.
// color 값은 styles.css의 색상 토큰 이름(violet, lilac, lime)이에요.

export const profile = {
  name: '김유진',
  nameEn: ['Kim', 'Yujin'],
  role: 'Frontend Developer',
  headline: ['사용자의 손끝에서', '완성되는 경험을 만듭니다.'],
  intro:
    '디테일한 인터랙션과 읽기 쉬운 코드를 좋아하는 프론트엔드 개발자입니다. 화면 하나를 만들더라도 왜 그렇게 동작해야 하는지 먼저 고민합니다.',
  links: [
    { label: 'GitHub', href: 'https://github.com/' },
  ],
}

export const stats = [
  { value: '7+', label: '개인·팀 프로젝트', color: 'violet' },
  { value: '4.5년', label: '퍼블리셔 실무', color: 'violet' },
  { value: '5개월', label: 'AI + X 융복합 교육', color: 'violet' },
]

export const values = [
  { title: '사용자 중심', desc: '기능보다 사용 흐름을 먼저 그려보고 화면을 설계합니다.', color: 'violet' },
  { title: '디테일', desc: '로딩, 빈 상태, 에러처럼 놓치기 쉬운 순간까지 챙깁니다.', color: 'violet' },
]

export const skills = [
  {
    group: 'Language',
    desc: '시맨틱 마크업을 신경 써서 작성해요.',
    items: ['JavaScript', 'HTML', 'CSS'],
    color: 'lime',
  },
  {
    group: 'Framework',
    desc: '컴포넌트 단위로 생각하고 상태를 단순하게 유지해요.',
    items: ['React', 'Vite', 'Redux'],
    color: 'lilac',
  },
  {
    group: 'Styling',
    desc: '디자인 토큰 기반으로 일관된 UI를 만들어요.',
    items: ['bootstrap', 'SCSS', 'Tailwind',],
    color: 'lime',
  },
  {
    group: 'Tooling',
    desc: '배포와 테스트까지 스스로 챙길 수 있어요.',
    items: ['Git', 'Figma', 'Vercel'],
    color: 'lilac',
  },
]

// category: '회사' 또는 '개인'. Projects 섹션 필터가 이 값으로 나뉘어요.
// tone: 카드 번호와 왼쪽 포인트 선 색.
export const projects = [
  {
    id: 1,
    title: 'Moodboard',
    category: '개인',
    period: '2026.03 — 2026.05',
    team: '개인 프로젝트',
    headline: '이미지를 끌어다 놓기만 하면 완성되는 무드보드',
    summary: '이미지를 드래그해 무드보드를 만들고 링크 하나로 팀원과 공유하는 협업 툴입니다. 실시간 동기화와 실행 취소를 지원해요.',
    stack: ['React', 'Zustand', 'Firebase'],
    tone: '#3D2BFF',
    links: { github: '#', demo: '#' },
  },
  {
    id: 2,
    title: 'Weather Ring',
    category: '개인',
    period: '2026.01 — 2026.02',
    team: '개인 프로젝트',
    headline: '하루 날씨를 시계처럼 한눈에 읽는 위젯',
    summary: '24시간 날씨를 원형 타임라인으로 보여주는 인터랙티브 위젯입니다. 드래그로 시간을 돌려보며 기온 변화를 확인할 수 있어요.',
    stack: ['React', 'SVG', 'OpenWeather API'],
    tone: '#15132B',
    links: { github: '#', demo: '#' },
  },
  {
    id: 3,
    title: 'Booklog',
    category: '회사',
    period: '2025.09 — 2025.12',
    team: '회사 · 프론트엔드 3인',
    headline: '읽은 문장을 모아 나만의 독서 통계를 만드는 서비스',
    summary: '읽은 책과 밑줄 그은 문장을 기록하고 월별 독서 통계를 차트로 보여줍니다. 프론트엔드 전체와 차트 컴포넌트를 담당했어요.',
    stack: ['Next.js', 'TypeScript', 'Supabase'],
    tone: '#3D2BFF',
    links: { github: '#', demo: '#' },
  },
  {
    id: 4,
    title: 'Pixel Type',
    category: '개인',
    period: '2025.07',
    team: '개인 실험작',
    headline: '타이핑하면 글자가 픽셀로 흩어지는 캔버스 실험',
    summary: '입력한 글자를 픽셀 파티클로 변환해 마우스 움직임에 반응하도록 만든 캔버스 실험작입니다.',
    stack: ['Canvas', 'JavaScript'],
    tone: '#15132B',
    links: { github: '#', demo: '#' },
  },
  {
    id: 5,
    title: 'Landing Kit',
    category: '회사',
    period: '2025.03 — 2025.06',
    team: '회사 · 디자인 시스템 팀',
    headline: '조립하듯 만드는 랜딩 페이지 컴포넌트 키트',
    summary: '재사용 가능한 랜딩 페이지 컴포넌트 라이브러리와 문서 사이트입니다. 디자인 토큰으로 테마를 바꿀 수 있어요.',
    stack: ['React', 'Storybook', 'CSS Modules'],
    tone: '#3D2BFF',
    links: { github: '#', demo: '#' },
  },
  {
    id: 6,
    title: 'Habit Grid',
    category: '개인',
    period: '2024.11',
    team: '개인 프로젝트',
    headline: '잔디를 채우는 재미로 이어가는 습관 트래커',
    summary: '잔디 그래프 형태로 습관을 체크하는 미니멀 트래커입니다. 데이터는 브라우저에 저장돼 로그인 없이 쓸 수 있어요.',
    stack: ['Vite', 'React', 'LocalStorage'],
    tone: '#15132B',
    links: { github: '#', demo: '#' },
  },
]
