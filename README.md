# CELLAXON company website

CELLAXON의 공식 회사·제품 홈페이지입니다. React와 Vite를 기반으로 하며, 공개한 제품과 출시를 준비 중인 제품을 구분해 소개합니다.

## 소개 범위

- **CELLAXON DevPulse** — VS Code를 위한 로컬 우선 Git 활동 분석 확장. 도움말(`/products/devpulse/`)은 확장 저장소의 사용 안내(`docs/guide`)를 옮긴 것이며, 화면은 가상의 예제 저장소입니다.
- **Haven for VS Code** — VS Code 안에서 WSL 컨테이너를 관리하는 확장. VS Code Marketplace와 Open VSX에 게시되어 있습니다. 스크린샷과 도움말(`/products/haven-vscode/`)은 확장 저장소의 매뉴얼(`docs/guide`)을 옮긴 것이며, 화면은 데모 데이터입니다.
- **CELLAXON Code Map** — Java Spring과 Rust axum API가 SQL까지 거치는 코드를 보여 주는 VS Code 확장(미리 보기). VS Code Marketplace와 Open VSX에 게시되어 있습니다. 도움말(`/products/code-map/`)은 확장의 README와 사이드바 도움말을 바탕으로 썼고, 화면은 직접 만든 가상의 예제 프로젝트입니다.
- **seogo** — 여러 AI 인물에게 의견을 듣는 MCP 서버(미리 보기). GitHub에 공개되어 있습니다. 첫 화면의 대화 그림은 실제 화면이 아니라 HTML로 그린 예이므로, 그 사실을 알리는 캡션을 함께 둡니다. 도움말(`/products/seogo/`)은 seogo의 README를 바탕으로 썼고, 화면은 빈 폴더에서 시작해 찍은 실제 Orca 화면입니다.
- **Ranvier** — 여러 단계의 워크플로를 만드는 Rust 라이브러리
- **Haven Desktop** — Windows에서 WSL 컨테이너(`wslc`)를 관리하는 데스크톱 앱. Microsoft Store 출시 준비 중이며, 출시 전까지는 "준비 중"으로 표시하고 다운로드 링크를 두지 않습니다.

Ranvier의 보조 개발 도구는 포트폴리오 구조를 명확히 하기 위해 홈페이지에서 별도 제품으로 노출하지 않습니다.

## 로컬 개발

Node.js 22 이상이 필요합니다.

```powershell
npm install
npm run dev
```

정적 프로덕션 빌드는 다음 명령으로 검증합니다. 빌드는 한국어·영어 첫 화면과 제품 도움말의 본문을 HTML에 미리 채웁니다(`scripts/prerender.mjs`).

```powershell
npm run check
```

## 라이선스 표시 바꾸기

첫 화면의 라이선스 표시는 `src/licenses.ts`에서 관리합니다. 소스를 아직 공개하지 않은 제품은 `"free"`로 적고, 공개하는 날 라이선스 이름으로 바꿉니다. `"free"`가 하나도 없으면 제품 목록 위의 문장이 소스 공개를 알리는 문장으로 나옵니다. 링크 공유 이미지의 부제도 같은 값을 따르므로 이어서 `npm run og`로 이미지를 다시 만들어 함께 커밋합니다(Node.js 22.18 이상과 Edge 또는 Chrome 필요).

## 구조

- `src/` — React 애플리케이션, 다국어 콘텐츠, 스타일
- `public/assets/` — 공식 브랜드·제품 이미지
- `docs/design/design-system.md` — 브랜드 토큰과 디자인 원칙
- `.github/workflows/deploy-pages.yml` — GitHub Pages 배포 워크플로

## 배포

`main` 브랜치의 프로덕션 빌드를 GitHub Actions가 GitHub Pages에 게시하도록 구성되어 있습니다. 실제 전환 시 저장소의 Pages Source를 **GitHub Actions**로 설정해야 합니다.

커스텀 도메인은 `cellaxon.com`입니다.
