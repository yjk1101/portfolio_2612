// 시안용 예시 데이터입니다. 실제 내용으로 바꿔 넣으면 화면에 그대로 반영돼요.
// color 값은 styles.css의 색상 토큰 이름(violet, lilac, lime)이에요.

export const profile = {
  name: '김유진',
  nameEn: ['Kim', 'Yujin'],
  role: 'Frontend Developer',
  headline: ['사용자의 손끝에서', '완성되는 경험을 만듭니다.'],
  intro:
    '디테일한 인터랙션을 좋아하는 프론트엔드 개발자입니다. 화면 하나를 만들더라도 왜 그렇게 동작해야 하는지 먼저 고민합니다.',
  links: [
    { label: 'GitHub', href: 'https://github.com/yjk1101' },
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
// roles: 카드의 '나의 역할' 목록. 한 줄에 하나씩, 2~3개 권장. 빈 배열이면 영역이 숨겨져요.
// image: 프로젝트 화면(16:10 권장). public/projects에 넣고 '/projects/파일이름'으로 적어요. null이면 '이미지 준비 중'이 보여요.
export const projects = [
  {
    id: 1,
    title: 'AI 그림일기',
    category: '개인',
    period: '2026.12',
    team: '4인 팀 프로젝트',
    headline: '생성형 AI Web App 기획 및 개발 프로젝트',
    summary: '오늘의 일기를 작성하면 그림 한장을 그려주고, 한 주의 그림 일기들을 모아 한주 만화를 그려주는 서비스',
    roles: [
      '메인, 로그인, 온보딩, 마이페이지 등 주요 화면 구현',
      '일기 쓰기 화면 구현 및 API 연결',
      '친구 추가·친구 소식·한주 만화 화면 구현, 공통 UI 정리',
    ],
    stack: ['FastAPI', 'React', 'Redux', 'Tailwind', 'Supabase', 'OpenAI API'],
    tone: '#3D2BFF',
    image: null,
    links: { github: 'https://github.com/vpfjt567/Drawry', demo: '#' },
  },
  {
    id: 2,
    title: 'AI 기반 따릉이 출퇴근 수요 예측',
    category: '개인',
    period: '2026.11',
    team: '4인 팀 프로젝트',
    headline: '빅데이터활용 분석 모델 개발 프로젝트',
    summary: '모델 학습을 통한 따릉이 출퇴근 수요 예측 및 대여소 안내 서비스',
    roles: [
      '수요 예측 모델 학습',
      '프로젝트 문서 작업',
    ],
    stack: ['Python', 'scikit-learn', 'Streamlit'],
    tone: '#15132B',
    image: '/projects/ringring.webp',
    links: { github: 'https://github.com/yjk1101/ringring', demo: 'https://ringring-kyj.streamlit.app/' },
  },
  {
    id: 3,
    title: '영화 예매 사이트',
    category: '개인',
    period: '2026.09 - 2026.10',
    team: '4인 팀 프로젝트',
    headline: 'Flask로 웹서비스 개발',
    summary: '영화 예매 및 굿즈 구매, 예매취소, 좋아요, 댓글 등 다양한 기능 서비스',
    roles: [
      '팀장',
      '메인, 로그인, 마이페이지 화면 구현',
      '공지사항, 회원탈퇴 기능 구현 및 전체 UI 공통화',
    ],
    stack: ['Python', 'Flask', 'JavaScript', 'Bootstrap', 'SQLite', 'Docker', 'Render'],
    tone: '#3D2BFF',
    image: '/projects/movie.webp',
    links: { github: 'https://github.com/moviemoviee/movie', demo: 'https://movie-project-1-0.onrender.com/' },
  },
  {
    id: 4,
    title: 'Book Store',
    category: '개인',
    period: '2026.08 - 2026.09',
    team: '개인 프로젝트',
    headline: 'OpenAPI 인터넷 서점',
    summary: '카카오 API를 활용해 도서 검색 서비스를 구현한 미니 프로젝트',
    roles: [
      '메인·서브 페이지 화면 전체 구현',
      '탭, 슬라이드, 미리보기 모달 등 인터랙션 구현',
    ],
    stack: ['Html', 'JavaScript', 'CSS', '카카오 API'],
    tone: '#15132B',
    image: '/projects/bookstore.webp',
    links: { github: 'https://github.com/yjk1101/bookstore', demo: 'https://yjk1101.github.io/bookstore/' },
  },
  {
    id: 5,
    title: '아이콘택배',
    category: '회사',
    period: '2024.06',
    team: '회사 · 퍼블리싱 전체 담당',
    headline: '골프 용품 택배 서비스 예약 사이트',
    summary: '아이콘 골프 택배 예약 사이트로 골프 용품 택배 예약 서비스',
    roles: [
      '전체 페이지 화면 퍼블리싱 구현',
      '스크롤 이펙트, 슬라이드, 모달 등 인터랙션 구현',
    ],
    stack: ['Html', 'JavaScript', 'CSS'],
    tone: '#3D2BFF',
    image: null,
    links: { github: '', demo: '' },
  },
]
