export type Accent = 'teal' | 'blue' | 'purple' | 'gray'

export interface ArchNode {
  id: string
  label: string
  tier: number // column index, 0 = leftmost
  accent: Accent
}
export interface ArchEdge {
  from: string
  to: string
}
export interface Architecture {
  nodes: ArchNode[]
  edges: ArchEdge[]
}

export interface Project {
  key: string
  name: string
  tagline: string
  badge: string
  type: string
  accent: Accent
  highlights: string[]
  stack: string[]
  cover?: string // optional screenshot at /covers/<file>; falls back to a designed cover
  links?: { label: string; url: string }[]
  arch: Architecture
}

export const profile = {
  name: '이창호',
  role: 'Backend Engineer',
  initials: 'LCH',
  photo: '/profile.jpg',
  badge: '코드잇 부트캠프 7기 · 신입 백엔드',
  // 핵심 후크: 신입이지만 실서비스를 직접 설계·배포·운영하고, 운영 관점까지 챙긴다
  tagline:
    '기능 구현을 넘어 운영 가능한 구조까지 고민하는 클라우드 기반 Node.js 백엔드 개발자입니다. AI·RAG 진로 플랫폼을 단독 설계·배포해 실서비스로 운영하고 있습니다.',
  intro:
    'Node.js·TypeScript 기반 백엔드를 다루는 신입 개발자 이창호입니다. 코드잇 부트캠프 「클라우드 기반 Node.js 백엔드 7기」에서 8개월간 RESTful API 설계, Prisma·PostgreSQL 데이터 모델링, 실시간 통신, 배포 자동화를 실제 프로젝트에 적용했습니다. 부트캠프 종료 후에는 AI·RAG 진로 플랫폼과 발달치료센터 CMS를 단독으로 설계·배포해 실서비스로 운영 중입니다.',
}

export const timeline = [
  { when: '2014.08', what: '대입 검정고시 (고졸) 합격' },
  { when: '2015–2018', what: '충청대학교 경영회계학과 졸업' },
  { when: '2025.10', what: '코드잇 부트캠프 클라우드 기반 Node.js 백엔드 7기 시작' },
  { when: '2026.03', what: '프롬프트 엔지니어 1급 (한국엔씨에스자격)' },
  { when: '2026.05', what: '부트캠프 수료 · 고급 팀 프로젝트 Welive' },
  { when: '2026.05~', what: '진로나침반 단독 설계·배포, 실서비스 운영 중' },
  { when: '2026.06~', what: '정지은 일산 ABA CMS 단독 구축, 실서비스 운영 중' },
]

export const aboutText =
  '표면적인 에러 메시지에서 멈추지 않고 공식 문서를 기준으로 도구의 동작 원리부터 다시 확인하며 학습합니다. 해결 과정에서 얻은 시행착오는 다음 작업에서 재사용할 수 있는 형태로 정리해, 동료가 같은 문제를 다시 겪지 않도록 공유합니다. AI는 단순 코드 생성기가 아니라 컨텍스트 관리와 보조 리뷰어로 활용할 때 가장 효과적이라고 보며, 도구의 한계를 인지하고 최종 판단은 사람이 진다는 원칙으로 사용합니다.'

export const techStack: { area: string; items: string[] }[] = [
  { area: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'TypeScript'] },
  { area: 'Database / ORM', items: ['PostgreSQL', 'pgvector', 'Prisma', 'AWS RDS'] },
  { area: 'Realtime / Queue', items: ['SSE', 'Redis Pub/Sub', 'Redis Streams', 'BullMQ'] },
  { area: 'Auth', items: ['JWT', 'Google OAuth', 'Kakao OAuth'] },
  { area: 'Infra / Deploy', items: ['Docker', 'AWS EC2·RDS·S3', 'GitHub Actions', 'Caddy'] },
  { area: 'AI', items: ['Claude API', 'Voyage AI', 'RAG (pgvector)', 'Gemini'] },
  { area: 'Test / Quality', items: ['Jest', 'Supertest', 'Zod', 'Pino', 'Sentry'] },
]

export const security = [
  { icon: 'lock', title: '인증 / 세션', body: 'bcrypt + JWT(Access·Refresh), refresh는 SHA-256 해시 저장 + 사용 시 회전·폐기. tokenVersion으로 강제 무효화.' },
  { icon: 'shield', title: '입력 방어', body: '전역 NUL 바이트 제거 미들웨어(퍼징으로 발견), 바디 100KB 제한, Zod·ValidationPipe 검증.' },
  { icon: 'users', title: '인가 / IDOR', body: '역할 기반 접근제어 + 같은 학교·학급 스코핑으로 임의 ID 접근 차단, 관리자 조치 감사 로그.' },
  { icon: 'activity', title: '회복탄력성', body: 'rate limit + opossum 서킷브레이커 + 지수백오프, dedupeKey 멱등, 500 스택 비노출 + Sentry 분리.' },
]

export const contact = {
  github: 'https://github.com/dlckdgh0523-lgtm',
  blog: 'https://blog.naver.com/moodie_lv3',
  email: 'dlckdgh0523@gmail.com',
  phone: '010-6772-9445',
}

// ── helpers to keep arch definitions terse ────────────────────────────────
const n = (id: string, label: string, tier: number, accent: Accent): ArchNode => ({ id, label, tier, accent })
const e = (from: string, to: string): ArchEdge => ({ from, to })

export const projects: Project[] = [
  {
    key: 'jinro',
    accent: 'blue',
    cover: '/covers/jinro.jpg',
    name: '진로나침반',
    tagline: '학생·교사용 AI 진로·진학 플랫폼 · 백엔드 전 영역 단독 설계·배포·운영',
    badge: '실서비스 운영 중 · 단독',
    type: '개인 · NestJS',
    highlights: [
      'AI 진로 상담: Claude 대화를 SSE 토큰 스트리밍으로 제공 — 단계 자동 전환(탐색→파악→추천→준비)·끊김 시 부분응답 보존·재연결',
      'RAG 검색: pgvector + tsvector + RRF 하이브리드에 Voyage AI 임베딩, 해시→의미 임베딩 무중단 전환',
      '공공데이터 적재: 커리어넷·대학알리미·한국장학재단·경기데이터드림 → EUC-KR 디코딩·정규화 후 대학·학과 7,300+ · 장학금 1,800+ · 학교 472건',
      'BullMQ 워커로 적재·임베딩·PDF 진로리포트(헤드리스 브라우저) 비동기 분리',
      'JWT(Access·Refresh) + Google·Kakao OAuth, 학생·교사·관리자 역할 분리, 학급 초대코드 흐름',
      '운영: AWS RDS(PostgreSQL+pgvector) 무중단 이전, Docker Compose + Caddy 자동 HTTPS on EC2, GitHub Actions CI/CD, Sentry·Pino·Zod',
    ],
    stack: ['NestJS', 'pgvector', 'RRF', 'Voyage AI', 'Claude API', 'BullMQ', 'Caddy', 'AWS RDS'],
    links: [
      { label: 'Live', url: 'https://www.jinro.it.kr' },
      { label: 'GitHub', url: 'https://github.com/dlckdgh0523-lgtm/jinro-backend' },
    ],
    arch: {
      nodes: [
        n('client', 'Client', 0, 'gray'),
        n('ingest', '공공데이터', 0, 'gray'),
        n('nest', 'NestJS API', 1, 'blue'),
        n('claude', 'Claude (SSE)', 2, 'teal'),
        n('rag', 'RAG · pgvector+RRF', 2, 'blue'),
        n('worker', 'BullMQ Worker', 2, 'purple'),
        n('rds', 'AWS RDS', 3, 'purple'),
      ],
      edges: [
        e('client', 'nest'),
        e('ingest', 'worker'),
        e('nest', 'claude'),
        e('nest', 'rag'),
        e('nest', 'worker'),
        e('rag', 'rds'),
        e('worker', 'rds'),
      ],
    },
  },
  {
    key: 'welive',
    accent: 'teal',
    cover: '/covers/welive.jpg',
    name: 'Welive (위리브)',
    tagline: '아파트 주민·관리 통합 플랫폼 · 실시간 알림 시스템 + 배포 자동화 전담',
    badge: '고급 팀 프로젝트 · 백엔드 4명',
    type: '팀 · Express v5',
    highlights: [
      'SSE 단일 서버 한계 → Redis Pub/Sub으로 다중 인스턴스 간 알림 전파',
      'BullMQ 비동기 큐로 대량 메시지 분리, 메인 API 응답 지연 제거',
      'Outbox 패턴으로 DB 트랜잭션과 알림 발송 일관성 보장, dedupeKey로 중복 차단',
      '6단계 GitHub Actions 파이프라인: 보안체크 → Docker 빌드 → ECR → EC2 → 로그분석 → Slack 알림',
      '통합 테스트 210건(Jest + Supertest, mock 없이 실제 DB·HTTP), 팀 누적 커밋 262건',
      'Claude PR Review를 워크플로에 통합해 PR 단위 코드 리뷰·보안 체크 자동화',
    ],
    stack: ['Express v5', 'TypeScript', 'Prisma', 'PostgreSQL', 'Redis', 'BullMQ', 'Docker', 'AWS EC2', 'GitHub Actions'],
    links: [
      { label: 'Live', url: 'https://www.nb07weliveteam4.cloud' },
      { label: 'GitHub', url: 'https://github.com/nb07-welive-team4/nb07-welive-team4' },
    ],
    arch: {
      nodes: [
        n('event', '도메인 이벤트', 0, 'gray'),
        n('outbox', 'Outbox', 1, 'teal'),
        n('pub', 'Redis Pub/Sub', 2, 'blue'),
        n('bull', 'BullMQ', 2, 'blue'),
        n('dedupe', 'dedupeKey', 3, 'purple'),
        n('sse', 'SSE → Client', 3, 'teal'),
        n('ec2', 'EC2 (CI/CD)', 4, 'purple'),
      ],
      edges: [
        e('event', 'outbox'),
        e('outbox', 'pub'),
        e('outbox', 'bull'),
        e('pub', 'sse'),
        e('bull', 'dedupe'),
        e('dedupe', 'sse'),
        e('sse', 'ec2'),
      ],
    },
  },
  {
    key: 'aba',
    accent: 'purple',
    cover: '/covers/aba.jpg',
    name: '정지은 일산 ABA',
    tagline: '발달치료센터 웹사이트 + 관리자 CMS · 백엔드 단독 구축 + 프로덕션 배포',
    badge: '실서비스 운영 중 · 단독',
    type: '개인 · NestJS',
    highlights: [
      '“프론트엔드가 계약” 원칙 — 기존 정적 프론트 디자인·필드명을 보존하고 백엔드를 응답 구조에 맞춤',
      'localStorage 시뮬레이션 관리자 → 실제 JWT 인증 + 전 콘텐츠 CRUD CMS(드래그 정렬·노출 토글·soft delete)',
      'SSE 기반 실시간 상담 알림 — 이벤트 ID + Last-Event-ID 재연결로 누락 방지',
      'JWT(12h) + tokenVersion 강제 무효화, 공용 PC 세션 강화(유휴 자동 로그아웃)',
      '이미지 sharp 리사이즈 후 S3 저장, 프론트(Vercel) + 백엔드(EC2) 분리 배포, Caddy 자동 HTTPS',
      '트러블슈팅: ValidationPipe implicit conversion이 JSON 배열을 파괴하던 문제를 응답 직접 검증으로 원인 특정·해결',
    ],
    stack: ['NestJS 11', 'Prisma', 'PostgreSQL', 'JWT', 'SSE', 'sharp', 'Caddy', 'AWS S3', 'Vercel'],
    links: [
      { label: 'Live', url: 'https://chungaba.com' },
      { label: 'GitHub', url: 'https://github.com/dlckdgh0523-lgtm/jung-ilsan-aba-backend' },
    ],
    arch: {
      nodes: [
        n('front', 'React (Vercel)', 0, 'gray'),
        n('api', 'NestJS API', 1, 'purple'),
        n('cms', 'Content CRUD', 2, 'blue'),
        n('notify', 'SSE 상담 알림', 2, 'teal'),
        n('s3', 'sharp → S3', 2, 'purple'),
        n('ec2', 'EC2 + Caddy', 3, 'purple'),
      ],
      edges: [e('front', 'api'), e('api', 'cms'), e('api', 'notify'), e('api', 's3'), e('cms', 'ec2'), e('s3', 'ec2')],
    },
  },
  {
    key: 'moonshot',
    accent: 'teal',
    cover: '/covers/moonshot.jpg',
    name: 'MoonShot',
    tagline: '프로젝트 일정 관리 서비스 · Task 도메인 백엔드 + Gemini 연동',
    badge: '중급 팀 프로젝트',
    type: '팀 · Express',
    highlights: [
      'Task / SubTask 도메인 CRUD API 설계·구현',
      'Google Gemini API 연동으로 사용자 입력 기반 Task 자동 생성',
      'Supabase · Vercel 배포, PR 템플릿 리뷰(Approve 2건 머지) · Conventional Commits',
    ],
    stack: ['Express', 'TypeScript', 'Prisma', 'PostgreSQL', 'Gemini', 'Supabase', 'Vercel'],
    arch: {
      nodes: [
        n('user', '사용자 입력', 0, 'gray'),
        n('api', 'Express API', 1, 'teal'),
        n('gem', 'Gemini', 2, 'blue'),
        n('task', 'Task 자동 생성', 2, 'purple'),
        n('db', 'Supabase', 3, 'purple'),
      ],
      edges: [e('user', 'api'), e('api', 'gem'), e('gem', 'task'), e('task', 'db'), e('api', 'db')],
    },
  },
  {
    key: 'seven',
    accent: 'blue',
    cover: '/covers/seven.jpg',
    name: 'Seven',
    tagline: '운동 인증 커뮤니티 서비스 · 그룹 도메인 백엔드',
    badge: '초급 팀 프로젝트 · 백엔드 5명',
    type: '팀 · Node.js',
    highlights: [
      'Group 도메인 CRUD API 설계·구현',
      'Node.js 기반 RESTful API 첫 팀 협업 경험',
    ],
    stack: ['Node.js', 'Express', 'JavaScript', 'Prisma', 'PostgreSQL'],
    arch: {
      nodes: [
        n('client', 'Client', 0, 'gray'),
        n('api', 'Express API', 1, 'blue'),
        n('group', 'Group 도메인', 2, 'teal'),
        n('db', 'PostgreSQL', 3, 'purple'),
      ],
      edges: [e('client', 'api'), e('api', 'group'), e('group', 'db')],
    },
  },
]

// 배경 별자리에 띄울 실제 기술 키워드 (의미 있는 노드)
export const techConstellation = [
  'Node.js',
  'TypeScript',
  'NestJS',
  'Express',
  'PostgreSQL',
  'Prisma',
  'Redis',
  'BullMQ',
  'SSE',
  'Docker',
  'AWS EC2',
  'Claude',
]
