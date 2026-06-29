# 이창호 · Backend Engineer — 3D Portfolio

클라우드 기반 Node.js 백엔드 개발자 이창호의 인터랙티브 3D 포트폴리오입니다.
실시간 이벤트 전파(SSE · Redis Pub/Sub · BullMQ)를 설계·운영해온 정체성을
Three.js 기반의 우주 · 기술 별자리 · 3D 컴퓨터 씬으로 표현했습니다.

## Tech

- **React + TypeScript + Vite**
- **Three.js** (`@react-three/fiber`, `@react-three/drei`)
- **Post-processing** (Bloom · ChromaticAberration · Vignette · Noise)
- **Tailwind CSS**, **Framer Motion**

## 주요 화면

- 그리드 우주 위 3D 컴퓨터 — 화면에 스택을 코드/SSH 터미널로 표시
- 실제 기술 스택 별자리(Node.js 시그니처 노드) 배경
- 회전하는 3D 프로젝트 카루셀 + 데이터 흐름 아키텍처 다이어그램

## 개발

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 프로덕션 빌드 → dist/
```

> 이미지 에셋은 `public/profile.jpg`, `public/covers/<project>.jpg` 에 위치합니다.

## 실서비스

- 진로나침반 — https://www.jinro.it.kr
- 정지은 일산 ABA — https://chungaba.com
