# 박미선 | Misun Park 개인 포트폴리오

서울사이버대학교 GitHub 포트폴리오 과목의 중간 개발 버전(v0.10.2). 산업용 부동산중개·건설·개발 분야의 경력과 사업 성과, 상담심리학 학업, 새로운 기술에 도전한 개인 학습 프로젝트 BizCard를 소개합니다.

## 실행 및 배포

- ZIP 압축을 해제하고 `index.html`을 브라우저로 엽니다.
- GitHub 사용자 사이트로 배포할 경우 기존 `ms1968-park.github.io` 저장소 존재 여부를 먼저 확인하고, 이 폴더의 **내용물**을 저장소 루트에 배치합니다. 기존 사이트가 있으면 덮어쓰지 말고 별도 작업 브랜치 또는 프로젝트 저장소를 사용합니다.
- Settings → Pages → Deploy from a branch → `main` / `(root)`를 지정합니다. 공개 주소는 `https://ms1968-park.github.io/`이며, `robots.txt`·`sitemap.xml`·검색엔진용 태그가 이 주소를 기준으로 작성되어 있습니다.

## 파일 구조

- `index.html`: 전체 섹션, 본문, 메타 정보(검색엔진·공유 미리보기 태그, 구조화 데이터 포함)
- `robots.txt`, `sitemap.xml`: 검색엔진 수집 안내
- `css/style.css`: 색상, 레이아웃, 반응형 스타일
- `css/dark.css`: 다크 모드 색상 (`style.css`에서 자동 생성, 직접 수정하지 않음)
- `js/main.js`: 모바일 메뉴, 프로젝트 필터, 현재 메뉴 표시, 메뉴 클릭 스크롤, 라이트/다크 테마 전환, 스크롤 등장·숫자 카운트업 등 애니메이션
- `fonts/`: 사이트에 쓰인 글자만 담은 Noto Sans KR 글꼴과 라이선스(SIL OFL)
- `img/`: 제공된 프로필 사진과 디오디앤씨 브로슈어의 실제 시공 전후 사진, `img/illustrations/`의 SVG 일러스트, 링크 공유 미리보기 카드 `img/og-image.jpg`
- `tools/`: 자동 생성 스크립트
  - `build-dark-css.py`: `style.css`의 색을 바꾼 뒤 실행해 `css/dark.css`를 다시 만듭니다. 자동 변환으로 표현하기 어려운 다크 모드 색(패널 그라데이션 등)은 이 스크립트 안에 직접 지정합니다.
  - `build-font.py`: 문구를 추가한 뒤 실행해 `fonts/noto-sans-kr.woff2`를 다시 만듭니다.
  - `build-og-image.py`: 공유 미리보기 카드 원본 `og-image.html`을 Edge로 찍어 `img/og-image.jpg`(1200×630)를 다시 만듭니다.
- `docs/`: 제작 기록 및 검수 체크리스트

## 템플릿 참고 및 출처

- 선정 템플릿: [congchu/portfolio-collection · resume-2-master](https://github.com/congchu/portfolio-collection/tree/main/resume-2-master)
- 원본 HTML의 고정 사이드바와 섹션 구조(소개·학력·경력·서비스·포트폴리오·연락처)를 참고했습니다. 원본 CSS/JS 및 라이선스 파일은 확보하지 못했으므로 이번 초안은 독립 작성한 HTML/CSS/JS 구현이며, 원본 템플릿을 직접 수정한 결과물로 주장하지 않습니다. 원본 파일 및 라이선스 확인 후 템플릿을 실제 적용할지 결정해야 합니다.
- 건설 사례·사진: 주식회사 디오디앤씨 회사 브로슈어, PDF 4·7·10·12페이지. 공개 사용 권한을 확인한 후 배포합니다.
- 개인 경력, 사업 실적, 개발 면적 및 Excel Export 작업: 본인 인터뷰 기준.
- BizCard 기술 및 기능: [프로젝트 README](https://github.com/ms1968-park/bizcard).
- 선 아이콘: [Tabler Icons](https://github.com/tabler/tabler-icons) (MIT License). SVG를 HTML에 직접 포함합니다.
- 글꼴: [Noto Sans KR](https://github.com/google/fonts/tree/main/ofl/notosanskr) (SIL Open Font License 1.1). 사이트에 쓰인 글자만 추려 `fonts/`에 포함하고, 라이선스는 `fonts/OFL.txt`에 동봉합니다.

## 개선 예정

- 원본 resume-2 ZIP 및 라이선스 확인
- 개발 현장 사진 및 사업체 사진 추가, 이선리 공식 지명 확인
- BizCard 실제 화면과 Excel Export PR/코드 스니펫 확보 및 연결 (가상 테스트 데이터만 사용)
- 공개 페이지 PC·모바일 테스트, 동료·교수 피드백 반영
- GitHub 활동 그래프 캡처 및 수행 시트 업데이트

## 버전 관리

작업 단위별로 실제 변경사항을 커밋하고 기능 브랜치 및 PR을 활용합니다. 아래 단계는 계획이며 완료된 이력으로 기록하지 않습니다.

1. 초안 및 원본 템플릿 정리
2. 프로필·경력·사업 내용 적용
3. 사업 프로젝트 사진 및 설명 보완
4. BizCard 코드 및 PR 증빙 추가
5. 반응형·접근성·SEO 테스트 및 개선
6. 배포·피드백 반영

## v0.2 — 시각적 정보 전달 개선

- 메뉴·섹션·경력·사업·성과·연락처에 자체 작성한 SVG 선형 아이콘을 추가했습니다. 외부 아이콘 라이브러리나 CDN은 사용하지 않습니다.
- 대표 개발사업 면적을 동일 단위의 가로 막대 그래프로 표시하고, 개발 프로세스와 BizCard 사용 흐름을 아이콘으로 시각화했습니다.
- BizCard 스마트폰 그림은 개념 그래픽이며 실제 앱 화면이 아닙니다. 기존 실제 프로젝트 사진은 유지했습니다.
- 기존 초안과 별도로 v0.2를 보관하며, GitHub 커밋·배포는 아직 수행하지 않았습니다.


## v0.3 디자인 개선

- 사업 분야별 대형 SVG 벡터 일러스트(공장, 건설, 스크린골프, 카페)
- 개발 개념도, BizCard 기능 흐름, GitHub 브랜치 흐름, 사람 중심 경영 일러스트 추가
- 실제 사진 및 증빙과 개념 일러스트를 구분하여 표시
- 외부 이미지 라이브러리 없이 `img/illustrations/`에 SVG 원본 보관

## v0.4 — 개인 프로젝트 및 도전 정신 강조

- BizCard를 회사 사업이 아닌 개인 학습 프로젝트로 명확히 구분했습니다.
- Personal Challenge 메뉴, 소개, 경력 타임라인 및 학습 과정의 메시지를 수정했습니다.
- Excel Export 기능 및 GitHub 개발 흐름은 유지하고 자기주도 학습 성과로 설명합니다.
- 기존 사업 영역, 사진, 대형 벡터 일러스트는 유지합니다.

## v0.5 — 경영 혁신 사례 추가 (배포 준비)

- v0.4는 사용자 확인 기준 GitHub Pages에 1차 공개되었습니다. v0.5는 기능 브랜치 및 PR 병합으로 반영했습니다(사용자가 제공한 Git 이력 기준).
- Business Innovation: 골프존 주문 시스템(2022년 정식 운영), 골프존 포인트 관리 시스템(2025년 정식 운영), 도메인 특화 AI 미래 전략 추가.
- 두 운영 시스템은 본인이 아이디어와 기능을 기획하고 외주 개발을 추진한 프로젝트이며 직접 코딩한 것으로 표기하지 않습니다. BizCard는 기존 Personal Challenge 유지.
- 성과와 운영 규모는 본인 제공 자료 기준이며 실제 스크린샷은 필요한 부분만 잘라내거나 불투명 영역으로 가린 공개용 사본입니다. 내부 원본 및 과제 PDF는 포함하지 않습니다.
- 미래 AI 활용 전략은 생성형 AI 마케팅 전략 6주차 과제에 근거하며 구현 완료로 표현하지 않습니다.
- 추천 작업 브랜치: `feature/business-innovation`; 커밋: `feat: add business innovation case studies`.
- `main`을 기준으로 브랜치를 생성해 수정 파일을 올리고 로컬 테스트 후 PR의 Files changed를 검토합니다. 병합 이후 Actions 및 공개 페이지를 확인합니다.

## v0.5.1 — 파비콘 추가

- 개인 이름의 영문 이니셜 PM을 기존 네이비·골드 색상으로 표현한 파비콘을 추가했습니다.
- `favicon.svg` 및 다양한 크기를 포함한 `favicon.ico`를 저장소 루트에 배치하고 HTML head에서 연결했습니다.
- 추천 작업 브랜치: `feature/favicon`; 커밋: `feat: 포트폴리오 파비콘 추가`.
- 배포 후 브라우저 탭에서 아이콘 표시를 확인합니다.
- 파비콘 변경은 PR을 통해 병합되었습니다(사용자 제공 Git 이력 기준).

## v0.5.2 — 회사 홈페이지 주소 정정

- 디오디앤씨 홈페이지 링크 및 표시 주소를 `dodnc.co.kr`로 정정했습니다.
- 사용자 제공 Git 이력 기준 별도 수정 커밋 `daa7e7f`로 main에 직접 반영되었습니다. 이 변경에 별도 PR은 생성되지 않았습니다.

## v0.6.0 — 첫 화면 및 개인 브랜드 디자인 개선 (배포 준비)

- 이름보다 핵심 가치와 경영 철학을 먼저 보여주는 첫 화면으로 재구성했습니다.
- 새 슬로건: 경험으로 가치를 만들고, 혁신으로 가능성을 넓히며, 사람과 함께 성장합니다.
- 대표 직책·상담심리학 재학 정보는 프로필 카드에서 소개하고, 사람 중심 경영 철학으로 연결합니다.
- 전문성, 기업가 정신, 경영 혁신, 배움과 도전을 표현하는 SVG 일러스트 4종과 관련 섹션 바로가기를 추가했습니다.
- 사업 실적 및 디지털 경영 혁신 지표 6개를 첫 화면에 통합했습니다. 대표 개발면적 55,000평은 4건의 합계이며, 재방문 증가율은 도입 전후 각 1개월 비교입니다.
- 기존 섹션·파비콘·공식 회사 홈페이지 주소를 유지합니다.
- 작업 브랜치: `design/home-branding`; 커밋: `design: 첫 화면 및 개인 브랜드 디자인 개선`.
- 기능 브랜치에서 검토한 후 PR 병합 및 공개 페이지 확인을 진행합니다. 이 버전의 GitHub 반영은 아직 완료되지 않았습니다.

## v0.6.1 — BizCard 기술 스택 브랜드 아이콘 추가 (배포 준비)

- 기존 기술 스택 10종의 이름은 유지하고 각 기술의 브랜드 SVG 아이콘을 추가했습니다.
- 아이콘은 Simple Icons 14.9.0의 브랜드 벡터를 사용했으며, 가독성과 기존 디자인에 맞춰 단색을 적용했습니다. 외부 CDN 및 폰트 파일 없이 HTML 내부에 SVG로 포함합니다.
- 출처: [Simple Icons](https://github.com/simple-icons/simple-icons) (CC0 1.0 프로젝트 라이선스; 각 브랜드의 상표는 해당 소유자의 권리이며, 별도 브랜드 가이드라인이 적용될 수 있습니다). 아이콘은 사용 기술 식별용이며 제휴를 의미하지 않습니다.
- PC 및 모바일에서 아이콘과 기술명이 함께 보이도록 반응형 그리드로 구성했습니다.
- 작업 브랜치: `design/bizcard-tech-icons`; 커밋: `design: BizCard 기술 스택 브랜드 아이콘 추가`.
- 기존 콘텐츠 및 기능은 변경하지 않았습니다. 실제 배포는 PR 검토 및 병합 이후 진행합니다.


## v0.6.2 — 공개 페이지 소개 문구 정리

- 첫 화면 성과 영역의 자료 제공자 관련 주석과 공개 페이지의 제작·검수·과제 보고서용 문구를 제거했습니다.
- 프로젝트 소개를 개인의 경험, 기획 역할, 실적 및 비전 중심으로 다듬고 이미지 캡션을 간결하게 정리했습니다.
- 포인트 시스템 상세 소개의 성과 비교 기준, 외주 개발 역할, 개발 개념도와 미래 전략의 계획 단계 표시는 유지합니다. 오전 방문 비율 변화는 제공된 약 15% 수치를 유지하며 상대 증가율과 퍼센트포인트의 구분은 별도 확인이 필요합니다.
- 기존 사진·아이콘 출처와 개발 기록은 README에 보존했습니다. 디자인, 기능, 이미지 및 링크는 변경하지 않았습니다.
- 작업 브랜치: `content/portfolio-copy-cleanup`; 커밋: `docs: 공개 포트폴리오 소개 문구 정리`.


## v0.6.3 — 한국어 중심 디자인 및 영문 이름 표기 정리

- 사이드바는 한국어 메뉴를 기본으로 하고, 영어는 작은 보조 표기로 아래에 배치합니다.
- 첫 화면, 성과 지표, 사업 카드, 비교 표기, 연락처 및 벡터 개념도에 있는 불필요한 영어를 한국어로 변경했습니다.
- 영어 슬로건과 일부 섹션·프로젝트 영문명은 한국어 제목의 보조 설명으로 유지합니다. 기술 및 서비스 고유명은 유지합니다.
- 영문 성명을 Misun Park로 통일하고 기존 PM 파비콘을 MP로 변경했습니다.
- 작업 브랜치: `content/korean-first`; 커밋: `content: 한국어 중심 포트폴리오 및 영문 이름 표기 개선`.
- 배포 전 PC·모바일 메뉴 및 기존 기능을 검수하고 PR 병합 후 공개 페이지를 확인합니다.


## v0.6.4 — 새로고침 시 스크롤 위치 안정화 및 문구 수정

- 새로고침하면 화면이 맨 아래로 갔다가 원래 위치로 돌아오던 현상을 해결했습니다. 지연 로딩 이미지 때문에 브라우저가 기준 위치를 잘못 잡던 것이 원인이었습니다.
- 사진·일러스트가 불러와지기 전에도 자리를 미리 잡아 두어, 이미지가 나타나며 화면이 밀리지 않게 했습니다.
- 메뉴를 눌러 이동해도 주소창에 `#섹션`이 남지 않게 해서, 새로고침하면 항상 보던 위치로 돌아옵니다.
- 첫 화면 헤드라인을 '평생학습자'로 다듬고, 1994–2000 경력 직함을 '변호사'로 수정했습니다. 첫 화면 버튼 문구는 '개인적 도전'을 유지합니다.
- 작업 브랜치: `fix/scroll-behavior` (PR #7). 문구 수정 2건은 main에 직접 반영했습니다.

### 주요 코드

**1. 스크롤 앵커링 끄기** (`css/style.css`)
새로고침하면 브라우저(Chrome)는 화면의 기준 요소를 잡아 위치를 맞춥니다. 그런데 지연 로딩 이미지 때문에 기준을 잘못 잡아 맨 아래로 갔다가 돌아오는 현상이 생겨서, 이 기능을 끕니다.

```css
html {
  scroll-behavior: auto;      /* 부드러운 스크롤은 CSS가 아니라 JS에서 메뉴 클릭 때만 적용 */
  scroll-padding-top: 24px;
  overflow-anchor: none;      /* 스크롤 앵커링 비활성화 */
}
```

**2. 이미지 자리 미리 잡기** (`index.html`, `css/style.css`)
이미지에 원본 크기(`width`·`height`)를 적어 두면, 브라우저가 불러오기 전에도 그 비율만큼 자리를 비워 둡니다. 그래서 이미지가 나타나도 아래 내용이 밀리지 않습니다.

```html
<img width="843" height="1068" loading="lazy" src="img/innovation/order-menu.webp" alt="…"/>
```

```css
/* 모바일에서 aspect-ratio:auto가 HTML 비율을 덮어써 높이가 0이 되던 문제 수정 */
.workflow-art img { aspect-ratio: auto 1000 / 330; }
```

**3. 보던 위치 복원은 브라우저에 맡기기** (`js/main.js`)

```js
// 새로고침 시 보던 위치를 브라우저가 복원하도록 명시한다.
if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
```

**4. 주소창에 `#섹션` 남기지 않기** (`js/main.js`)
주소에 `#섹션`이 남아 있으면 새로고침할 때 브라우저가 보던 위치 대신 그 섹션으로 이동합니다. 그래서 메뉴를 클릭하면 주소를 바꾸지 않고 직접 이동시키고, 외부에서 `#섹션` 주소로 들어온 경우에도 도착한 뒤 `#`을 지웁니다.

```js
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');  // '움직임 줄이기' 설정
const cleanUrl = () => history.replaceState(history.state, '', location.pathname + location.search);

document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
  const id = decodeURIComponent(link.getAttribute('href').slice(1));
  const target = id && document.getElementById(id);
  if (!target) return;
  event.preventDefault();                       // 주소창에 #이 붙지 않게 기본 이동을 막고
  const behavior = reduceMotion.matches ? 'auto' : 'smooth';
  if (id === 'header') window.scrollTo({ top: 0, behavior });
  else target.scrollIntoView({ behavior });     // 직접 이동한다
  // 키보드·화면낭독기 포커스도 목적지로 옮긴다.
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  if (location.hash) cleanUrl();
}));

// 외부에서 #섹션 주소로 들어온 경우, 도착한 뒤 주소에서 #을 지운다.
window.addEventListener('load', () => {
  if (location.hash) cleanUrl();
}, { once: true });
```

> 메뉴 클릭 시 이동 방식(`scrollIntoView`)은 v0.8.2에서 속도를 조절할 수 있는 직접 애니메이션으로 바뀌었습니다. 주소창에 `#`을 남기지 않는 방식은 그대로 유지합니다.

## v0.7.0 — 아이콘·글꼴·색상 디자인 개편

- 선 아이콘 67개를 Tabler 아이콘으로 교체했습니다. 기술 스택 브랜드 로고는 유지합니다.
- 글꼴을 Noto Sans KR로 바꿨습니다.
- 남색 배경 위의 금색은 대비가 강한 노란색으로, 밝은 배경의 금색은 선명한 앰버로 바꿨습니다.
- 일러스트 14종의 색을 선명하게 조정했습니다.
- 스크린골프 일러스트 2종(스크린골프 룸, 주문 키오스크)을 새로 그렸습니다.
- 작업 브랜치: `design/visual-refresh` (PR #8), `design/golf-illustrations` (PR #9).

## v0.8.0 — 다크 모드

- 기기 설정을 따라 라이트/다크 모드가 자동으로 적용되고, 사이드바 버튼으로 직접 바꿀 수 있습니다. 직접 고른 모드는 다음 방문 때도 유지됩니다.
- 페이지가 그려지기 전에 모드를 정해, 처음 열 때 밝은 화면이 잠깐 보이는 깜박임이 없습니다.
- 다크 모드 색은 `style.css`에서 자동으로 만들어(`tools/build-dark-css.py`) 두 모드의 디자인이 어긋나지 않게 했습니다.
- 다크 모드에서 갈색으로 보이던 박스들을 남색으로 통일했습니다. 카페 브랜드 카드는 브랜드 색을 유지합니다.
- 작업 브랜치: `feature/dark-mode` (PR #10), `fix/dark-warm-boxes` (PR #11).

## v0.8.1 — 카드 배치 반응형 개선

- 자기소개·학력·BizCard 기능·개발 과정 카드는 화면이 넓으면 아이콘을 왼쪽, 글을 오른쪽에 두고, 좁으면 세로로 쌓아 가운데 정렬합니다.
- 개발 과정의 마지막 단계는 초록 테두리로 강조해 다크 모드에서도 또렷하게 보입니다.
- 비전 인용문은 단어 단위로 자연스럽게 줄바꿈되도록 했고, 주문 시스템 그림의 화살표와 경력 타임라인 아이콘을 다듬었습니다.
- 작업 브랜치: `design/overview-cards` (PR #12).

## v0.8.2 — 메뉴 이동 속도 개선 및 새로고침 시 글꼴 밀림 해결

- 메뉴를 누르면 거리에 따라 0.35~0.9초 안에 해당 섹션에 도착하고, 도착할 때는 천천히 감속해 부드럽게 멈춥니다. 이동 중에 직접 스크롤하면 바로 멈추고, 기기에서 '움직임 줄이기'를 켰다면 애니메이션 없이 바로 이동합니다.
- 새로고침할 때 구글 글꼴이 늦게 적용되면서 줄바꿈이 바뀌어 화면이 밀렸다 돌아오던 현상을 해결했습니다. 사이트에 쓰인 글자만 담은 글꼴 파일(약 100KB)을 사이트에 포함하고 가장 먼저 불러옵니다.
- 이 글꼴 파일에 없는 글자는 구글 글꼴이 채우므로, 새 문구를 넣어도 글자가 깨지지 않습니다. 새 글자가 들어간 문구를 추가했다면 `python tools/build-font.py`로 글꼴 파일을 다시 만듭니다.
- 작업 브랜치: `fix/scroll-speed` (PR #13).

### 주요 코드

**1. 속도를 정할 수 있는 스크롤 애니메이션** (`js/main.js`)
브라우저 기본 부드러운 스크롤(`scrollIntoView({behavior:'smooth'})`)은 속도를 정할 수 없어서 먼 거리에서 느렸습니다. 그래서 매 화면 프레임(`requestAnimationFrame`)마다 위치를 직접 옮깁니다. 이동 시간은 거리에 비례해 0.35~0.9초 사이로 정합니다.

```js
function scrollToTarget(getTop){
  stopScroll();
  const from = window.scrollY;
  const distance = getTop() - from;
  // '움직임 줄이기' 설정이거나 거의 같은 자리면 바로 이동
  if (reduceMotion.matches || Math.abs(distance) < 2) { window.scrollTo(0, getTop()); return; }
  const duration = Math.min(900, Math.max(350, 350 + Math.abs(distance) * 0.12));
  let start = 0;
  const step = now => {
    if (!start) start = now;
    const t = Math.min(1, (now - start) / duration);         // 경과 시간 비율 0~1
    // 목적지(getTop)는 매 프레임 다시 잰다: 지나가며 이미지가 불러와져 페이지가 길어져도 정확히 도착
    window.scrollTo(0, from + (getTop() - from) * ease(t));
    scrollAnim = t < 1 ? requestAnimationFrame(step) : 0;
  };
  scrollAnim = requestAnimationFrame(step);
}
```

**2. 부드럽게 멈추는 감속 곡선** (`js/main.js`)
CSS의 `cubic-bezier()`와 같은 곡선을 JS로 계산합니다. `(0.3, 0, 0.1, 1)`은 짧게 가속한 뒤, 이동 시간의 후반부 내내 천천히 감속해 목적지에 미끄러지듯 도착합니다.

```js
function cubicBezier(x1, y1, x2, y2){
  const bez = (a, b, s) => 3 * a * s * (1 - s) ** 2 + 3 * b * s * s * (1 - s) + s ** 3;
  const slope = (a, b, s) => 3 * a * (1 - s) ** 2 + 6 * (b - a) * s * (1 - s) + 3 * (1 - b) * s * s;
  return t => {
    if (t <= 0 || t >= 1) return t <= 0 ? 0 : 1;
    let s = t;                                    // 뉴턴법으로 x(s) = t 인 s를 찾는다
    for (let i = 0; i < 8; i++) {
      const d = slope(x1, x2, s);
      if (Math.abs(d) < 1e-6) break;
      s -= (bez(x1, x2, s) - t) / d;
    }
    return bez(y1, y2, Math.min(1, Math.max(0, s)));
  };
}
const ease = cubicBezier(0.3, 0, 0.1, 1);         // 부드러운 출발, 길고 완만한 도착
```

**3. 방문자가 직접 스크롤하면 즉시 멈추기 / 기존과 같은 자리에 도착하기** (`js/main.js`)

```js
let scrollAnim = 0;
const stopScroll = () => { if (scrollAnim) { cancelAnimationFrame(scrollAnim); scrollAnim = 0; } };
['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(type =>
  window.addEventListener(type, stopScroll, { passive: true }));

// CSS의 scroll-padding-top(위쪽 여백)과 대상의 scroll-margin-top을 반영해
// 기존 scrollIntoView와 같은 자리에 멈추게 한다.
function scrollTargetTop(target){
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const top = window.scrollY + target.getBoundingClientRect().top - pad - margin;
  return Math.max(0, Math.min(max, Math.round(top)));
}
```

메뉴 클릭 처리는 v0.6.4와 같고(주소창에 `#`을 남기지 않음), 이동하는 한 줄만 바뀌었습니다.

```js
// v0.6.4: target.scrollIntoView({ behavior });
scrollToTarget(id === 'header' ? () => 0 : () => scrollTargetTop(target));
```

**4. 사이트 글꼴을 직접 포함하고 가장 먼저 불러오기** (`index.html`, `css/style.css`)
구글 글꼴을 나중에 받아 오면 처음에는 다른 글꼴로 그려졌다가 바뀌면서 줄바꿈이 달라집니다. 사이트에 쓰인 글자만 담은 글꼴 파일을 미리 불러와(`preload`) 처음부터 제 글꼴로 그립니다.

```html
<!-- 사이트 글꼴은 미리 받아 둔다 -->
<link rel="preload" href="fonts/noto-sans-kr.woff2" as="font" type="font/woff2" crossorigin=""/>
<!-- 구글 글꼴은 없는 글자를 채우는 보조용: 화면 그리기를 막지 않게 불러온다 -->
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400..800&display=swap"
      rel="stylesheet" media="print" onload="this.media='all'"/>
```

```css
@font-face {
  font-family: 'Noto Sans KR Site';
  src: url(../fonts/noto-sans-kr.woff2) format('woff2');
  font-weight: 400 800;          /* 가변 글꼴: 굵기 400~800 */
  font-style: normal;
  font-display: block;           /* 다른 글꼴로 먼저 그렸다가 바꾸지 않는다 */
}
body {
  /* 사이트 글꼴 → 없는 글자는 구글 Noto Sans KR → 기기 기본 글꼴 */
  font-family: 'Noto Sans KR Site', 'Noto Sans KR', 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif;
}
```

**5. 쓰인 글자만 담은 글꼴 파일 만들기** (`tools/build-font.py`)
원본 Noto Sans KR(약 10MB)에서 `index.html`·`js/main.js`·`css/style.css`에 쓰인 글자만 남기고, 쓰는 굵기 범위(400~800)로 줄여 약 100KB 파일을 만듭니다.

```python
font = TTFont(source_font())
sub = subset.Subsetter(options)
sub.populate(text=collect_text())                  # 사이트에 쓰인 글자 + 영문·숫자·문장부호
sub.subset(font)                                   # 필요한 글자만 남기고
font = instancer.instantiateVariableFont(font, {'wght': (400, 800)})  # 쓰는 굵기 범위로 줄인다
font.flavor = 'woff2'
font.save('fonts/noto-sans-kr.woff2')
```

## v0.9.0 — 애니메이션 및 그라데이션

- **스크롤 등장**: 섹션 제목·카드·사진이 화면에 들어올 때 아래에서 살짝 떠오르며 나타납니다. 함께 나타나는 카드는 0.08초 간격으로 차례로 나옵니다.
- **숫자 카운트업**: 첫 화면의 성과 지표 6개가 0부터 1.1초 동안 올라갑니다. 숫자는 단위 쪽에 붙어 자라고 단위는 움직이지 않습니다.
- **막대 그래프**: 개발사업별 면적 막대가 화면에 보일 때 왼쪽부터 차오릅니다.
- **카드 마우스 반응**: 프로젝트·정보 카드에도 가치 카드와 같은 '살짝 떠오르기'를 적용했습니다(마우스가 있는 기기만).
- **테마 전환**: 라이트/다크 모드를 바꾸면 화면 전체가 0.35초 동안 부드럽게 바뀌고(View Transitions), 해·달 아이콘이 돌며 나타납니다. 지원하지 않는 브라우저에서는 바로 바뀝니다.
- **메뉴 강조 막대**: 현재 메뉴의 노란 강조 막대가 다음 메뉴로 미끄러지듯 이동합니다. 페이지 맨 아래에 닿으면 '연락처'가 강조되도록 고쳤습니다.
- **그라데이션**: 흰 박스(첫 화면, 섹션 패널)는 흰색에서 청회색으로, 남색 박스(사이드바, 성과 지표, 프로필 카드, 개발면적 합계)는 대각선으로 살짝 밝아지는 그라데이션을 적용했습니다. 다크 모드에서도 그라데이션이 보이도록 다크용 색을 따로 지정했습니다.
- 애니메이션은 투명도와 이동만 사용해 레이아웃이 밀리지 않고, 새로고침해 보던 위치로 돌아오면 보이는 영역은 애니메이션 없이 바로 표시합니다. 기기에서 '움직임 줄이기'를 켜면 모든 애니메이션이 꺼집니다.
- 작업 브랜치: `feature/animations-gradients` (PR #16).

## v0.10.0 — 검색엔진 최적화(SEO)

이름 검색("박미선", "Misun Park")을 1순위, 사업 관련 검색을 2순위로 두고, 문구는 그대로 둔 채 검색엔진과 링크 공유에 필요한 정보를 추가했습니다.

- **대표 주소 지정**: `https://ms1968-park.github.io/`를 이 페이지의 대표 주소(canonical)로 지정하고, 검색엔진이 이미지 미리보기를 크게 쓸 수 있도록 했습니다.
- **공유 미리보기 카드**: 카카오톡·페이스북·링크드인·X 등에 링크를 붙이면 남색 카드(이름, 영문 이름, 경험 · 혁신 · 동반성장, 두 회사 대표 직함, 프로필 사진)가 뜹니다. 카드는 `tools/og-image.html`에서 만들고 `tools/build-og-image.py`로 JPG(68KB)를 다시 만들 수 있습니다.
- **구조화 데이터(JSON-LD)**: 검색엔진이 사람 정보를 알아볼 수 있도록 이름(박미선 / Misun Park), 직함(오케이팩토리부동산중개 대표, 주식회사 디오디앤씨 대표), GitHub·디오디앤씨 홈페이지, 이메일·전화번호를 schema.org 형식으로 넣었습니다. 학력과 지역은 넣지 않았습니다.
- **robots.txt, sitemap.xml**: 검색엔진이 사이트 전체를 수집해도 되고 sitemap이 어디 있는지 알려 줍니다. 구글 Search Console·네이버 서치어드바이저 등록은 다음에 진행합니다.
- 글꼴 파일을 다시 만들어, 이전 버전에서 빠져 있던 글자 40개를 채웠습니다.
- 작업 브랜치: `feature/seo`.

## v0.10.1 — 개발사업 현장 사진 추가

- **고주리·석포리·이선리 개발사업**: 개념 일러스트 대신 실제 현장 사진(`img/gojuri-site.webp`, `img/seokpo-site.webp`, `img/iseon-site.webp`)을 넣었습니다.
- **카드 디자인 통일**: 세 카드를 금의리 개발사업 카드와 같은 형태로 바꿨습니다. 위에는 사진만 두고, 아래에 개발사업 번호, 사업명, 면적, 설명, '현장 사진' 표시가 차례로 나옵니다.
- 작업 브랜치: `feature/gojuri-photo`.

## v0.10.2 — 금의리 개발사업 사진 교체

- **금의리 개발사업**: 카드 사진을 새 현장 사진(`img/keumui-site.webp`)으로 바꿨습니다. 원본 왼쪽에 있던 흰 삼각형 부분은 잘라 냈습니다.
- 건설 프로젝트의 지붕공사 '공사 후' 사진(`img/roof-after.webp`)은 그대로 둡니다(그 칸에서는 해당 부분이 잘려 보이지 않음).
- 작업 브랜치: `feature/keumui-photo`.
