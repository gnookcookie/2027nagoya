# 2027 나고야 여행 앱

고베 · 교토 · 나고야 · 게로 8박 9일(2027.1.20 ~ 1.28) 일정 웹앱.

- 주소: https://gnookcookie.github.io/2027nagoya/
- 일행 화면: 주소 뒤에 `?view=group` (5일차부터 보임, 한 번 열면 그 폰에 기억됨 / 되돌리기 `?view=owner`)
- 미리보기 시각: `?now=2027-01-26T10:40` (그 시각 기준으로 '지금'·'다음 집합' 표시)

## 구조
- 일정 데이터: `src/data/trip.json`
- 화면: `src/components/` (일정 · 장소 카드 · 지도)
- 지도: CARTO 글자 없는 지도 + MapLibre. 키는 저장소 변수 `CARTO_KEY`
- 정산·입국: 구글 시트 + Apps Script (`apps-script/README.md`). 주소는 저장소 변수 `SHEET_URL`
- `main`에 올리면 GitHub Actions가 자동으로 빌드해서 GitHub Pages에 배포
