# BPDL 홈페이지

서강대학교 기계공학과 이승엽 교수 연구실(BPDL) 홈페이지. GitHub Pages로 배포.

## 페이지

| 파일 | 내용 |
|---|---|
| `index.html` | 첫 화면(연구 장면 애니메이션), 숫자 요약, 연구 요약, 소식 |
| `research.html` | 연구 분야, 장비, 과거 연구 |
| `people.html` | 교수, 구성원, 졸업생 진로 |
| `pubs.html` | 논문(연도 필터), 특허 |
| `project-lg.html`, `project-ats.html`, `project-midbar.html` | 진행 중인 과제별 상세 (배경·목표, 원리도, 참여자). 참여자는 시트 members의 `projects` 칸으로 자동 표시 |
| `join.html` | 지원 안내, 지원서 링크, 개인정보 안내 |

## 내용 고치는 법

| 바꿀 것 | 파일 |
|---|---|
| **구성원·소식·논문·특허·졸업생 (주로 여기서 수정)** | 구글 시트 [BPDL 홈페이지 데이터](https://docs.google.com/spreadsheets/d/1jPOGyawaImfKpOel-SnYBguKsK9FDZAm5Ri6pvQYU6o/edit) — 탭 이름(members, news, papers, patents, alumni)과 첫 줄(열 이름)은 바꾸지 말 것. 저장하면 몇 분 안에 반영. 아래 `data/*.csv`는 시트를 못 읽을 때 쓰는 예비본이며 열 설명은 같음 |
| 구성원 | `data/members.csv` — `group`: 연구교수 / 박사과정 / 연구원 / 석사과정 / 학부연구생, `projects`: 참여 과제 키를 `;`로 이어 적음 (lg, ats, midbar — 목록은 `assets/site.js`의 `PROJECTS`), `research`: 개인 연구 (연구 페이지 표에 자동 표시) |
| 구성원 학위 | `data/members.csv`의 `degree_bs`(학사) · `degree_ms`(석사) · `degree_phd`(박사) — 받은 학위만 `학교 학과 · 취득 연월` 형식, 예: `서강대학교 기계공학과 · 2026.02`. 재학 중인 과정은 비워 둠(`since`로 `M.S. 서강대학교 기계공학과 · 2026.03~`처럼 자동 표시). 빈칸이면 표시 안 함 |
| 졸업생 | `data/alumni.csv` — `category`: 대기업 / 중견·기타 기업 / 교수·연구기관 / 국내 진학 / 해외 진학, 병역특례면 `military`=Y |
| 논문 | `data/papers.csv` — `type`: SCI / KCI, 표지논문이면 `cover`=Y, `doi`를 적으면 DOI 링크가 생김 |
| 특허 | `data/patents.csv` |
| 소식 | `data/news.csv` (위쪽이 최신) — `people`: 참여 학생, `venue`: 저널·학회, `metric`: IF·상위 %·표지논문 등, `link`, `photo`(예: `img/news/2026-06.jpg`) |
| 논문에서 굵게 표시할 이름 | `assets/site.js`의 `labNames` (members.csv의 영문 이름은 자동 포함) |
| 로고 | `assets/logo.svg` (파비콘은 `assets/favicon.svg`) |
| 공유 미리보기 이미지 | `assets/og.png` (1200×630). 학교 주소로 옮기면 각 페이지의 `og:url`, `og:image` 주소도 바꿔야 함 |
| 지원서 링크, 개인정보 보호책임자 | `assets/site.js` 맨 위 `CONFIG` |
| 연구·지원 안내 문구 | 각 `.html` 파일 |

- **이메일은 `아이디 [at] 도메인` 형태로 적습니다.** 화면에서만 주소로 조립돼 스팸 수집을 줄입니다.
- 사진은 세로 3:4로 잘라 `assets/`에 올리고(예: `assets/ph-park-jeonghun.jpg`, 240×320 정도), 시트 members 탭의 `photo` 칸에 그 경로를 적습니다. 비우면 이름 칸이 나옵니다.
- GitHub 웹에서 파일을 열고 연필 아이콘으로 고친 뒤 Commit하면 1~2분 안에 반영됩니다.

## 로컬 미리보기

```
python3 -m http.server
```
후 http://localhost:8000 접속 (파일을 더블클릭해서 열면 데이터가 안 보입니다).
