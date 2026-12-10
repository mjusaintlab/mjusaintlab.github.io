# SAINT LAB 웹사이트

명지대학교 SAINT Lab 사이트입니다. https://mjusaintlab.github.io

`main` 브랜치에 push하면 GitHub Actions가 빌드해서 자동으로 배포합니다 (1~2분).

## 내용 고치기

내용은 전부 `src/data/` 아래 YAML 파일에 있습니다. GitHub 웹에서 파일을 열고 연필 아이콘으로 고친 뒤 Commit하면 됩니다.

| 고칠 것 | 파일 |
|---|---|
| 소식 (홈의 News) | `src/data/news.yaml` |
| Research 페이지 항목 (슬라이드 이미지는 `public/research/`) | `src/data/research.yaml` |
| 교수님 프로필, 구성원 추가, 졸업 처리 | `src/data/members.yaml` |
| Board 게시물 | `src/data/board.yaml` |
| 논문, 특허 추가 | `src/data/publications.yaml` |
| 연구 과제 | `src/data/projects.yaml` |
| 홈 문구 (히어로, Vision, 연구 분야 카드, Join us), 주소, 로고 | `src/data/site.yaml` |

## 이미지 넣기

이미지는 `public/` 폴더에 올리고, YAML에는 `/`로 시작하는 경로를 적습니다.

- 로고: `public/logo.png`를 교체 (파일 이름을 바꾸면 `site.yaml`의 `logo`도 수정)
- 히어로 배경: `public/hero.mp4` (또는 `.webm`, `.gif`)를 올리고 `site.yaml`의 `hero.media: /hero.mp4`
- 구성원 사진: `public/members/이름.jpg`를 올리고 `members.yaml`의 `photo: /members/이름.jpg` (세로 4:5 권장)

## 로컬에서 보기

```bash
npm install
npm run dev
```

## 구조

- `src/pages/` 페이지 (Home, Research, Publications, Professor, Members, Board, Projects)
- `src/layouts/Base.astro` 헤더, 푸터
- `src/styles/global.css` 스타일 전체
- `.github/workflows/deploy.yml` 배포
