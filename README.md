# 🎹 Yuna Park — Pianist Homepage

클래식/재즈 피아니스트를 위한 미니멀 홈페이지. Next.js 14 + TypeScript로 제작.

## 프로젝트 구조

```
musician-site/
├── src/
│   ├── app/
│   │   ├── globals.css      # 전체 스타일
│   │   ├── layout.tsx        # 루트 레이아웃 + 메타데이터
│   │   └── page.tsx          # 메인 페이지 (컴포넌트 조합)
│   ├── components/
│   │   ├── Navbar.tsx        # 상단 네비게이션
│   │   ├── Hero.tsx          # 히어로 섹션
│   │   ├── MusicPlayer.tsx   # 음악 재생 플레이어
│   │   ├── Concerts.tsx      # 공연 일정
│   │   ├── Gallery.tsx       # 포토 갤러리
│   │   ├── Portfolio.tsx     # 포트폴리오
│   │   ├── Lessons.tsx       # 레슨 안내
│   │   ├── About.tsx         # 소개
│   │   └── Footer.tsx        # 푸터
│   └── hooks/
│       └── useReveal.ts      # 스크롤 애니메이션 훅
├── package.json
├── tsconfig.json
└── next.config.js
```

## 로컬 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인하세요.

## Vercel 배포 방법

### 방법 1: GitHub 연동 (추천)

1. 이 프로젝트를 GitHub에 push합니다:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/musician-site.git
   git push -u origin main
   ```

2. [vercel.com](https://vercel.com)에 로그인합니다.

3. **"Add New Project"** 클릭 → GitHub 레포 선택.

4. Framework는 자동으로 **Next.js**가 감지됩니다.

5. **"Deploy"** 클릭하면 완료!

### 방법 2: Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

프롬프트에 따라 진행하면 자동으로 배포됩니다.

---

배포 후 `https://your-project.vercel.app` 형태의 URL을 받게 됩니다.
커스텀 도메인도 Vercel 대시보드에서 연결할 수 있습니다.

## 커스터마이징

- **이름/텍스트**: 각 컴포넌트 파일에서 직접 수정
- **색상**: `globals.css`의 `:root` CSS 변수 수정
- **이미지 추가**: `public/` 폴더에 이미지를 넣고 `<Image>` 컴포넌트로 교체
- **공연/트랙 데이터**: 각 컴포넌트의 배열 데이터를 수정
