# Portfolio

React와 Vite로 만든 1페이지 프론트엔드 포트폴리오입니다.

## 기술 스택

- React 19
- Vite 7
- CSS (프레임워크 없이 직접 작성)

## 실행 방법

```bash
npm install
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # 프로덕션 빌드 (dist/)
npm run preview  # 빌드 결과 미리보기
```

## 구성

| 섹션 | 내용 |
| --- | --- |
| Hero | 이름 카드와 소개 문구 |
| 01 About | 소개와 특징 |
| 02 Skills | 기술 스택 |
| 03 Projects | 프로젝트 목록 |
| Outro | 마지막 인사 |

## 폴더 구조

```
src/
├── components/   # 섹션별 컴포넌트
├── hooks/        # 스크롤 등장 애니메이션
├── data.js       # 프로필, 기술, 프로젝트 데이터
├── styles.css    # 전체 스타일과 색 토큰
├── App.jsx
└── main.jsx
```

내용을 바꾸려면 `src/data.js`를, 색을 바꾸려면 `src/styles.css` 맨 위의 `:root` 토큰을 수정하면 됩니다.
