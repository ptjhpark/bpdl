# BPDL 홈페이지

서강대학교 기계공학과 이승엽 교수 연구실(BPDL) 홈페이지. GitHub Pages로 배포.

## 내용 고치는 법

| 바꿀 것 | 파일 |
|---|---|
| 구성원 | `data/members.csv` (사진은 `photo` 열을 추가하고 `img/이름.jpg` 경로 입력) |
| 졸업생 | `data/alumni.csv` (`category`: 대기업 / 중견·기타 기업 / 교수·연구기관 / 해외 진학, 병역특례면 `military`=Y) |
| 논문 | `data/papers.csv` (`type`: SCI / KCI, 표지논문이면 `cover`=Y) |
| 특허 | `data/patents.csv` (`kind`: 국내출원 / 국내등록 / 국제출원 / 국제등록) |
| 소식 | `data/news.csv` (위쪽이 최신) |
| 연구·지원 안내 문구 | `index.html` |

숫자 요약과 그래프는 CSV에서 자동 계산됩니다. GitHub 웹에서 파일을 열고 연필 아이콘으로 고친 뒤 Commit하면 1~2분 안에 사이트에 반영됩니다.

## 로컬 미리보기

```
python3 -m http.server
```
후 http://localhost:8000 접속 (CSV를 fetch로 읽기 때문에 파일을 더블클릭해 열면 데이터가 안 보입니다).
