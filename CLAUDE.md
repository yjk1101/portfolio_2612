# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

한국어 1페이지 프론트엔드 포트폴리오. React 19 + Vite 7, JavaScript(JSX). TypeScript, 라우터, CSS 프레임워크는 쓰지 않는다.

## 명령어

```powershell
npm install
npm run dev      # 개발 서버, 기본 포트 5173
npm run build    # dist/에 프로덕션 빌드
npm run preview  # 빌드 결과 확인
```

테스트와 린트는 설정되어 있지 않다. `.claude/launch.json`의 미리보기 설정 `portfolio`에는 이 폴더의 절대 경로가 들어 있으므로 폴더를 옮기면 함께 고쳐야 한다.

## 구조

- **내용(`src/data.js`)**: 프로필, 숫자, 특징, 기술, 프로젝트 데이터. 현재 값은 모두 지어낸 예시다. 단, 섹션 제목과 About 본문은 각 컴포넌트에, 메뉴 항목은 `Header.jsx`의 `NAV`에 있다.
- **화면(`src/components/`)**: `App.jsx`는 섹션을 순서대로 배치만 한다. 섹션 번호(`01`~`03`)는 컴포넌트에 직접 적혀 있고 메뉴는 섹션 `id`로 연결되므로, 섹션을 추가하거나 순서를 바꾸면 번호, `id`, `NAV`를 함께 맞춘다. `SectionHead`는 About, Skills, Projects가 공유한다. 마지막 `Outro`는 번호와 메뉴 없이 "Goodbye" 인사, GitHub 버튼, 푸터만 둔다.
- **스타일(`src/styles.css`)**: 전체 스타일이 이 파일 하나에 있다. 색 토큰은 맨 위 `:root`, 반응형 규칙(960px, 560px)은 맨 아래에 모여 있다. 클래스 이름은 BEM 방식(`card__name`, `section--dark`).

### 데이터에서 색이 적용되는 방식

두 가지 방식이 섞여 있다.

- `stats`, `values`, `skills`의 `color`는 **토큰 이름**이다(`violet`, `lilac`, `lime`). 컴포넌트가 인라인 `--c: var(--이름)`으로 넘기고 CSS가 `var(--c)`를 쓴다.
- `projects`의 `tone`은 **hex 값**이다. 인라인 `--tone`으로 넘어가 카드의 번호 색과 왼쪽 포인트 선에 쓰인다. 흰 카드 위에 올라가므로 너무 밝은 색은 피한다.


### 등장 애니메이션

`data-reveal` 속성이 있는 요소는 `opacity: 0`으로 시작하고, `App`에서 한 번 호출하는 `useReveal`이 화면에 들어온 요소에 `.is-visible`을 붙인다. 필터로 나중에 생기는 카드는 `MutationObserver`가 잡는다.

- `.is-visible`은 React 밖에서 DOM에 직접 붙는다. `data-reveal` 요소의 `className`이 리렌더링 중에 바뀌면 이 클래스가 지워져 요소가 사라진다. 상태에 따라 바뀌는 클래스는 다른 요소에 둔다.
- 브라우저 패널이 숨겨져 있으면 `IntersectionObserver`가 동작하지 않아 화면이 비어 보일 수 있다. 코드 오류로 단정하지 말 것.

## 디자인 결정 사항

- 색은 바이올렛(메인)과 라임(포인트), 남색(`--night`)만 쓴다. 코랄과 틸은 너무 화려하다는 이유로 뺐으니 다시 넣지 않는다.
- 남색 배경에서는 `--violet`이 잘 보이지 않아 `--lilac`을 쓴다. Skills 카드는 라임과 연보라를 번갈아 쓴다.
- About 특징 카드, Skills 카드, Projects 카드는 hover 효과를 맞춘다: 위로 뜨지 않고, 왼쪽 세로 포인트 선이 길어지며 테두리와 그림자만 살짝 바뀐다.
- Projects 카드는 흰 카드에 왼쪽 글(번호, 제목·설명, 나의 역할(`roles`), 기술·링크), 오른쪽 프로젝트 화면(16:10)을 2단으로 두고, 960px 이하에서는 이미지가 글 위로 간다. 이미지는 `public/projects/`에 두고 `data.js`의 `image`에 `/projects/파일이름` 경로로 적으며, `null`이면 '이미지 준비 중'이 보인다. 번호와 포인트 선 색은 바이올렛 `#3D2BFF`과 남색 `#15132B`을 번갈아 쓴다. 왼쪽 색 패널과 큰 반투명 첫 글자 디자인은 참고 사이트와 비슷하다는 이유로 뺐다.
- Hero는 이름·직함 한 줄, 제목, 소개, 버튼을 가운데 정렬하고, 제목 뒤에 천천히 움직이는 흐린 라임 원(`.hero__orb`) 하나만 둔다. 연보라는 베이지 배경에서 멍처럼 탁해 보여 바꿨다. 또렷한 도형을 추가하거나 원을 늘리지 않는다. 'UI · INTERACTION · WEB' 같은 키워드 줄, 격자 배경, 이름 카드(정사각형, 잎사귀 모양), 아치형 카드 스택, 도형 그리드, 또렷한 떠다니는 원은 모두 시도한 뒤 뺐다.
- About의 특징 카드는 2개이고, 기술 스택은 About이 아닌 Skills 섹션에 둔다.
- Contact 섹션(이메일, 연락 링크)은 사용자 요청으로 빼고 마지막 인사(Outro)로 바꿨다. Outro 배경은 남색(`--night`)이다.
- 참고 사이트(portfolio-carrotkang.vercel.app)는 분위기만 참고한다. 사용자가 따라 한 느낌을 원하지 않는다.
