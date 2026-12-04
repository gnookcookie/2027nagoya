# 사진 요청 목록 (구글 지도 사진)

각 장소를 구글 지도에서 열어 **그 장소의 사진** 중 대표 사진을 골라, 아래 **파일 이름**으로 저장해 `src/photos/user/` 폴더에 올리면 앱에 자동으로 들어갑니다. 사진이 없는 일정은 사진 없이 표시됩니다.

## 올리는 방법

1. https://github.com/gnookcookie/2027nagoya/tree/main/src/photos/user 열기
2. 오른쪽 위 **Add file → Upload files**
3. 이름을 맞춘 사진들을 끌어다 놓고 **Commit changes**
4. 1~2분 뒤 배포가 끝나면 앱에 반영 (앱은 자동으로 새로고침)

- 파일 이름은 `일정ID.jpg` (png, webp도 됨). 가로 1200px 정도면 충분
- 후보가 여러 곳인 일정은 실제로 갈 곳의 사진 한 장
- 날짜 맨 위 대표 사진은 `day-1.jpg` ~ `day-9.jpg`. 없으면 그날 대표 일정의 사진이 대신 쓰임
- 사진을 채팅으로 보내 주면 이름 맞춰 올리는 것은 Claude가 대신 할 수 있음

## 1일차 · 01/20 고베 입국 & 로컬 미식

| 파일 이름 | 일정 | 구글 지도에서 찾을 장소 |
|---|---|---|
| `day-1.jpg` | 날짜 대표 사진 (선택) | 없으면 `d1-06` 사진 사용 |
| `d1-01.jpg` | 10:00 간사이 국제공항 도착 | [関西国際空港](https://www.google.com/maps/search/?api=1&query=%E9%96%A2%E8%A5%BF%E5%9B%BD%E9%9A%9B%E7%A9%BA%E6%B8%AF) |
| `d1-02.jpg` | 11:15 리무진 버스 → 산노미야 | [三ノ宮駅](https://www.google.com/maps/search/?api=1&query=%E4%B8%89%E3%83%8E%E5%AE%AE%E9%A7%85) |
| `d1-03.jpg` | 12:30 호텔에 짐 맡기기 | [HOTEL SUI 神戸三宮 by ABEST](https://www.google.com/maps/search/?api=1&query=HOTEL%20SUI%20%E7%A5%9E%E6%88%B8%E4%B8%89%E5%AE%AE%20by%20ABEST) |
| `d1-04.jpg` | 13:00 나가타혼쇼켄 · 보카케 소바메시 | [長田本庄軒 三宮センタープラザ店](https://www.google.com/maps/search/?api=1&query=%E9%95%B7%E7%94%B0%E6%9C%AC%E5%BA%84%E8%BB%92%20%E4%B8%89%E5%AE%AE%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC%E3%83%97%E3%83%A9%E3%82%B6%E5%BA%97) |
| `d1-05.jpg` | 14:30 산책 & 간식 | [南京町](https://www.google.com/maps/search/?api=1&query=%E5%8D%97%E4%BA%AC%E7%94%BA) / [生田神社](https://www.google.com/maps/search/?api=1&query=%E7%94%9F%E7%94%B0%E7%A5%9E%E7%A4%BE) / [北野異人館街](https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E9%87%8E%E7%95%B0%E4%BA%BA%E9%A4%A8%E8%A1%97) / [老祥記](https://www.google.com/maps/search/?api=1&query=%E8%80%81%E7%A5%A5%E8%A8%98) / [元祖ぎょうざ苑](https://www.google.com/maps/search/?api=1&query=%E5%85%83%E7%A5%96%E3%81%8E%E3%82%87%E3%81%86%E3%81%96%E8%8B%91) |
| `d1-06.jpg` | 17:30 하버랜드 & 메리켄 파크 야경 | [メリケンパーク](https://www.google.com/maps/search/?api=1&query=%E3%83%A1%E3%83%AA%E3%82%B1%E3%83%B3%E3%83%91%E3%83%BC%E3%82%AF) |
| `d1-07.jpg` | 19:00 그릴 잇페이 · 비프카츠 | [グリル一平 三宮店](https://www.google.com/maps/search/?api=1&query=%E3%82%B0%E3%83%AA%E3%83%AB%E4%B8%80%E5%B9%B3%20%E4%B8%89%E5%AE%AE%E5%BA%97) |
| `d1-08.jpg` | 21:00 체크인 · 대욕장 · 무료 야식 | [HOTEL SUI 神戸三宮 by ABEST](https://www.google.com/maps/search/?api=1&query=HOTEL%20SUI%20%E7%A5%9E%E6%88%B8%E4%B8%89%E5%AE%AE%20by%20ABEST) |

## 2일차 · 01/21 고베규 런치 → 교토

| 파일 이름 | 일정 | 구글 지도에서 찾을 장소 |
|---|---|---|
| `day-2.jpg` | 날짜 대표 사진 (선택) | 없으면 `d2-07` 사진 사용 |
| `d2-01.jpg` | 10:00 체크아웃 · 짐 보관 | [HOTEL SUI 神戸三宮 by ABEST](https://www.google.com/maps/search/?api=1&query=HOTEL%20SUI%20%E7%A5%9E%E6%88%B8%E4%B8%89%E5%AE%AE%20by%20ABEST) |
| `d2-02.jpg` | 11:30 고베규 철판구이 런치 | [モーリヤ本店](https://www.google.com/maps/search/?api=1&query=%E3%83%A2%E3%83%BC%E3%83%AA%E3%83%A4%E6%9C%AC%E5%BA%97) / [神戸プレジール](https://www.google.com/maps/search/?api=1&query=%E7%A5%9E%E6%88%B8%E3%83%97%E3%83%AC%E3%82%B8%E3%83%BC%E3%83%AB) / [ビフテキのカワムラ](https://www.google.com/maps/search/?api=1&query=%E3%83%93%E3%83%95%E3%83%86%E3%82%AD%E3%81%AE%E3%82%AB%E3%83%AF%E3%83%A0%E3%83%A9) |
| `d2-03.jpg` | 13:15 JR 신쾌속 → 교토 | [京都駅](https://www.google.com/maps/search/?api=1&query=%E4%BA%AC%E9%83%BD%E9%A7%85) |
| `d2-04.jpg` | 14:15 호텔 엘시언트 교토 짐 보관 | [ホテルエルシエント京都](https://www.google.com/maps/search/?api=1&query=%E3%83%9B%E3%83%86%E3%83%AB%E3%82%A8%E3%83%AB%E3%82%B7%E3%82%A8%E3%83%B3%E3%83%88%E4%BA%AC%E9%83%BD) |
| `d2-05.jpg` | 15:00 가와라마치 · 데라마치 아케이드 | [新京極商店街](https://www.google.com/maps/search/?api=1&query=%E6%96%B0%E4%BA%AC%E6%A5%B5%E5%95%86%E5%BA%97%E8%A1%97) / [四条河原町](https://www.google.com/maps/search/?api=1&query=%E5%9B%9B%E6%9D%A1%E6%B2%B3%E5%8E%9F%E7%94%BA) / [寺町京極商店街](https://www.google.com/maps/search/?api=1&query=%E5%AF%BA%E7%94%BA%E4%BA%AC%E6%A5%B5%E5%95%86%E5%BA%97%E8%A1%97) |
| `d2-06.jpg` | 18:30 교토 라멘 | [貝だし麺 きた田](https://www.google.com/maps/search/?api=1&query=%E8%B2%9D%E3%81%A0%E3%81%97%E9%BA%BA%20%E3%81%8D%E3%81%9F%E7%94%B0) / [らーめん 千の風 京都](https://www.google.com/maps/search/?api=1&query=%E3%82%89%E3%83%BC%E3%82%81%E3%82%93%20%E5%8D%83%E3%81%AE%E9%A2%A8%20%E4%BA%AC%E9%83%BD) |
| `d2-07.jpg` | 20:30 기온 · 폰토초 밤 산책 | [先斗町](https://www.google.com/maps/search/?api=1&query=%E5%85%88%E6%96%97%E7%94%BA) / [祇園](https://www.google.com/maps/search/?api=1&query=%E7%A5%87%E5%9C%92) |

## 3일차 · 01/22 아라시야마 · 난젠지

| 파일 이름 | 일정 | 구글 지도에서 찾을 장소 |
|---|---|---|
| `day-3.jpg` | 날짜 대표 사진 (선택) | 없으면 `d3-02` 사진 사용 |
| `d3-01.jpg` | 08:30 JR 사가노선 → 사가아라시야마 | [嵯峨嵐山駅](https://www.google.com/maps/search/?api=1&query=%E5%B5%AF%E5%B3%A8%E5%B5%90%E5%B1%B1%E9%A7%85) |
| `d3-02.jpg` | 09:00 아라시야마 | [竹林の小径](https://www.google.com/maps/search/?api=1&query=%E7%AB%B9%E6%9E%97%E3%81%AE%E5%B0%8F%E5%BE%84) / [渡月橋](https://www.google.com/maps/search/?api=1&query=%E6%B8%A1%E6%9C%88%E6%A9%8B) / [天龍寺](https://www.google.com/maps/search/?api=1&query=%E5%A4%A9%E9%BE%8D%E5%AF%BA) |
| `d3-03.jpg` | 11:00 아라시야마 요시무라 · 수타 소바 | [嵐山よしむら](https://www.google.com/maps/search/?api=1&query=%E5%B5%90%E5%B1%B1%E3%82%88%E3%81%97%E3%82%80%E3%82%89) |
| `d3-04.jpg` | 13:30 게아게역으로 이동 | [蹴上駅](https://www.google.com/maps/search/?api=1&query=%E8%B9%B4%E4%B8%8A%E9%A7%85) |
| `d3-05.jpg` | 14:30 난젠지 | [南禅寺](https://www.google.com/maps/search/?api=1&query=%E5%8D%97%E7%A6%85%E5%AF%BA) |
| `d3-06.jpg` | 16:30 교토역 이세탄 식품관 · 포르타 | [ジェイアール京都伊勢丹](https://www.google.com/maps/search/?api=1&query=%E3%82%B8%E3%82%A7%E3%82%A4%E3%82%A2%E3%83%BC%E3%83%AB%E4%BA%AC%E9%83%BD%E4%BC%8A%E5%8B%A2%E4%B8%B9) |
| `d3-07.jpg` | 18:30 교토 경양식 또는 라멘 | [グリルキャピタル東洋亭 ポルタ店](https://www.google.com/maps/search/?api=1&query=%E3%82%B0%E3%83%AA%E3%83%AB%E3%82%AD%E3%83%A3%E3%83%94%E3%82%BF%E3%83%AB%E6%9D%B1%E6%B4%8B%E4%BA%AD%20%E3%83%9D%E3%83%AB%E3%82%BF%E5%BA%97) / [京都拉麺小路](https://www.google.com/maps/search/?api=1&query=%E4%BA%AC%E9%83%BD%E6%8B%89%E9%BA%BA%E5%B0%8F%E8%B7%AF) |

## 4일차 · 01/23 나고야 이동 & 매장 답사

| 파일 이름 | 일정 | 구글 지도에서 찾을 장소 |
|---|---|---|
| `day-4.jpg` | 날짜 대표 사진 (선택) | 없으면 `d4-02` 사진 사용 |
| `d4-01.jpg` | 09:30 체크아웃 · 교토역 | [ホテルエルシエント京都](https://www.google.com/maps/search/?api=1&query=%E3%83%9B%E3%83%86%E3%83%AB%E3%82%A8%E3%83%AB%E3%82%B7%E3%82%A8%E3%83%B3%E3%83%88%E4%BA%AC%E9%83%BD) |
| `d4-02.jpg` | 10:30 신칸센 → 나고야 | [名古屋駅](https://www.google.com/maps/search/?api=1&query=%E5%90%8D%E5%8F%A4%E5%B1%8B%E9%A7%85) |
| `d4-04.jpg` | 12:00 기시멘 점심 | [驛釜きしめん](https://www.google.com/maps/search/?api=1&query=%E9%A9%9B%E9%87%9C%E3%81%8D%E3%81%97%E3%82%81%E3%82%93) / [住よし 名古屋駅](https://www.google.com/maps/search/?api=1&query=%E4%BD%8F%E3%82%88%E3%81%97%20%E5%90%8D%E5%8F%A4%E5%B1%8B%E9%A7%85) |
| `d4-05.jpg` | 13:30 히가시야마선 → 사카에 | [栄駅](https://www.google.com/maps/search/?api=1&query=%E6%A0%84%E9%A7%85) |
| `d4-06.jpg` | 14:00 사카에 · 야바초 매장 답사 | [名古屋パルコ](https://www.google.com/maps/search/?api=1&query=%E5%90%8D%E5%8F%A4%E5%B1%8B%E3%83%91%E3%83%AB%E3%82%B3) / [ユニクロ 栄](https://www.google.com/maps/search/?api=1&query=%E3%83%A6%E3%83%8B%E3%82%AF%E3%83%AD%20%E6%A0%84) / [GU 栄](https://www.google.com/maps/search/?api=1&query=GU%20%E6%A0%84) / [AAPE STORE NAGOYA](https://www.google.com/maps/search/?api=1&query=AAPE%20STORE%20NAGOYA) / [BAPE STORE NAGOYA](https://www.google.com/maps/search/?api=1&query=BAPE%20STORE%20NAGOYA) |
| `d4-07.jpg` | 18:30 안카케 스파게티 | [スパゲッティハウス チャオ](https://www.google.com/maps/search/?api=1&query=%E3%82%B9%E3%83%91%E3%82%B2%E3%83%83%E3%83%86%E3%82%A3%E3%83%8F%E3%82%A6%E3%82%B9%20%E3%83%81%E3%83%A3%E3%82%AA) / [スパゲッティハウス ヨコイ 住吉本店](https://www.google.com/maps/search/?api=1&query=%E3%82%B9%E3%83%91%E3%82%B2%E3%83%83%E3%83%86%E3%82%A3%E3%83%8F%E3%82%A6%E3%82%B9%20%E3%83%A8%E3%82%B3%E3%82%A4%20%E4%BD%8F%E5%90%89%E6%9C%AC%E5%BA%97) |

## 5일차 · 01/24 합류 · 렌터카 · 게로 온천

| 파일 이름 | 일정 | 구글 지도에서 찾을 장소 |
|---|---|---|
| `day-5.jpg` | 날짜 대표 사진 (선택) | 없으면 `d5-06` 사진 사용 |
| `d5-01.jpg` | 오전 일행 츄부공항 입국 → 나고야역 | [中部国際空港](https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E9%83%A8%E5%9B%BD%E9%9A%9B%E7%A9%BA%E6%B8%AF) |
| `d5-02.jpg` | 12:00 나고야역 합류 & 점심 | [名古屋駅](https://www.google.com/maps/search/?api=1&query=%E5%90%8D%E5%8F%A4%E5%B1%8B%E9%A7%85) / [きしめん 名古屋駅](https://www.google.com/maps/search/?api=1&query=%E3%81%8D%E3%81%97%E3%82%81%E3%82%93%20%E5%90%8D%E5%8F%A4%E5%B1%8B%E9%A7%85) |
| `d5-05.jpg` | 15:30 료칸 · 호텔 체크인 | [下呂温泉](https://www.google.com/maps/search/?api=1&query=%E4%B8%8B%E5%91%82%E6%B8%A9%E6%B3%89) |
| `d5-06.jpg` | 16:00 온천 거리 산책 & 입욕 | [下呂温泉街](https://www.google.com/maps/search/?api=1&query=%E4%B8%8B%E5%91%82%E6%B8%A9%E6%B3%89%E8%A1%97) |
| `d5-07.jpg` | 18:30 히다규 저녁 | [下呂 飛騨牛 焼肉](https://www.google.com/maps/search/?api=1&query=%E4%B8%8B%E5%91%82%20%E9%A3%9B%E9%A8%A8%E7%89%9B%20%E7%84%BC%E8%82%89) |

## 6일차 · 01/25 게로 → 야바초

| 파일 이름 | 일정 | 구글 지도에서 찾을 장소 |
|---|---|---|
| `day-6.jpg` | 날짜 대표 사진 (선택) | 없으면 `d6-08` 사진 사용 |
| `d6-02.jpg` | 10:00 체크아웃 · 마무리 산책 | [下呂温泉合掌村](https://www.google.com/maps/search/?api=1&query=%E4%B8%8B%E5%91%82%E6%B8%A9%E6%B3%89%E5%90%88%E6%8E%8C%E6%9D%91) / [下呂温泉街](https://www.google.com/maps/search/?api=1&query=%E4%B8%8B%E5%91%82%E6%B8%A9%E6%B3%89%E8%A1%97) |
| `d6-06.jpg` | 13:30 텐무스 간식 | [千寿 天むす](https://www.google.com/maps/search/?api=1&query=%E5%8D%83%E5%AF%BF%20%E5%A4%A9%E3%82%80%E3%81%99) / [地雷也 天むす](https://www.google.com/maps/search/?api=1&query=%E5%9C%B0%E9%9B%B7%E4%B9%9F%20%E5%A4%A9%E3%82%80%E3%81%99) |
| `d6-07.jpg` | 15:00 야바초 · 사카에 숙소 체크인 (3박) | [矢場町駅](https://www.google.com/maps/search/?api=1&query=%E7%9F%A2%E5%A0%B4%E7%94%BA%E9%A7%85) |
| `d6-08.jpg` | 18:30 야바톤 · 미소카츠 | [矢場とん 矢場町本店](https://www.google.com/maps/search/?api=1&query=%E7%9F%A2%E5%A0%B4%E3%81%A8%E3%82%93%20%E7%9F%A2%E5%A0%B4%E7%94%BA%E6%9C%AC%E5%BA%97) |

## 7일차 · 01/26 나가시마 데이

| 파일 이름 | 일정 | 구글 지도에서 찾을 장소 |
|---|---|---|
| `day-7.jpg` | 날짜 대표 사진 (선택) | 없으면 `d7-03` 사진 사용 |
| `d7-01.jpg` | 아침 코메다 커피 또는 편의점 | [コメダ珈琲店 矢場町](https://www.google.com/maps/search/?api=1&query=%E3%82%B3%E3%83%A1%E3%83%80%E7%8F%88%E7%90%B2%E5%BA%97%20%E7%9F%A2%E5%A0%B4%E7%94%BA) / [コメダ珈琲店 栄](https://www.google.com/maps/search/?api=1&query=%E3%82%B3%E3%83%A1%E3%83%80%E7%8F%88%E7%90%B2%E5%BA%97%20%E6%A0%84) |
| `d7-02.jpg` | 08:30 메이테쓰 버스센터 집합 | [名鉄バスセンター](https://www.google.com/maps/search/?api=1&query=%E5%90%8D%E9%89%84%E3%83%90%E3%82%B9%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC) |
| `d7-03.jpg` | 09:30 나가시마 스파랜드 오픈런 | [ナガシマスパーランド](https://www.google.com/maps/search/?api=1&query=%E3%83%8A%E3%82%AC%E3%82%B7%E3%83%9E%E3%82%B9%E3%83%91%E3%83%BC%E3%83%A9%E3%83%B3%E3%83%89) |
| `d7-04.jpg` | 12:30 재즈드림 나가시마 | [三井アウトレットパーク ジャズドリーム長島](https://www.google.com/maps/search/?api=1&query=%E4%B8%89%E4%BA%95%E3%82%A2%E3%82%A6%E3%83%88%E3%83%AC%E3%83%83%E3%83%88%E3%83%91%E3%83%BC%E3%82%AF%20%E3%82%B8%E3%83%A3%E3%82%BA%E3%83%89%E3%83%AA%E3%83%BC%E3%83%A0%E9%95%B7%E5%B3%B6) |
| `d7-05.jpg` | 16:30 유아미노시마 | [湯あみの島](https://www.google.com/maps/search/?api=1&query=%E6%B9%AF%E3%81%82%E3%81%BF%E3%81%AE%E5%B3%B6) |
| `d7-06.jpg` | 20:30 야식 자유 | [世界の山ちゃん 本店](https://www.google.com/maps/search/?api=1&query=%E4%B8%96%E7%95%8C%E3%81%AE%E5%B1%B1%E3%81%A1%E3%82%83%E3%82%93%20%E6%9C%AC%E5%BA%97) / [風来坊 栄](https://www.google.com/maps/search/?api=1&query=%E9%A2%A8%E6%9D%A5%E5%9D%8A%20%E6%A0%84) |

## 8일차 · 01/27 히츠마부시 & 시내 쇼핑

| 파일 이름 | 일정 | 구글 지도에서 찾을 장소 |
|---|---|---|
| `day-8.jpg` | 날짜 대표 사진 (선택) | 없으면 `d8-02` 사진 사용 |
| `d8-01.jpg` | 아침 코메다 커피 또는 편의점 | [コメダ珈琲店 矢場町](https://www.google.com/maps/search/?api=1&query=%E3%82%B3%E3%83%A1%E3%83%80%E7%8F%88%E7%90%B2%E5%BA%97%20%E7%9F%A2%E5%A0%B4%E7%94%BA) / [コメダ珈琲店 栄](https://www.google.com/maps/search/?api=1&query=%E3%82%B3%E3%83%A1%E3%83%80%E7%8F%88%E7%90%B2%E5%BA%97%20%E6%A0%84) |
| `d8-02.jpg` | 11:30 히츠마부시 · 단체 식사 | [ひつまぶし名古屋 備長 ラシック店](https://www.google.com/maps/search/?api=1&query=%E3%81%B2%E3%81%A4%E3%81%BE%E3%81%B6%E3%81%97%E5%90%8D%E5%8F%A4%E5%B1%8B%20%E5%82%99%E9%95%B7%20%E3%83%A9%E3%82%B7%E3%83%83%E3%82%AF%E5%BA%97) / [まるや本店](https://www.google.com/maps/search/?api=1&query=%E3%81%BE%E3%82%8B%E3%82%84%E6%9C%AC%E5%BA%97) |
| `d8-03.jpg` | 13:30 오스 상점가 & 사카에 쇼핑 | [大須商店街](https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E9%A0%88%E5%95%86%E5%BA%97%E8%A1%97) / [ユニクロ 栄](https://www.google.com/maps/search/?api=1&query=%E3%83%A6%E3%83%8B%E3%82%AF%E3%83%AD%20%E6%A0%84) / [GU 栄](https://www.google.com/maps/search/?api=1&query=GU%20%E6%A0%84) / [AAPE STORE NAGOYA](https://www.google.com/maps/search/?api=1&query=AAPE%20STORE%20NAGOYA) / [BAPE STORE NAGOYA](https://www.google.com/maps/search/?api=1&query=BAPE%20STORE%20NAGOYA) / [名古屋パルコ](https://www.google.com/maps/search/?api=1&query=%E5%90%8D%E5%8F%A4%E5%B1%8B%E3%83%91%E3%83%AB%E3%82%B3) / [ドン・キホーテ 栄本店](https://www.google.com/maps/search/?api=1&query=%E3%83%89%E3%83%B3%E3%83%BB%E3%82%AD%E3%83%9B%E3%83%BC%E3%83%86%20%E6%A0%84%E6%9C%AC%E5%BA%97) |

## 9일차 · 01/28 귀국

| 파일 이름 | 일정 | 구글 지도에서 찾을 장소 |
|---|---|---|
| `day-9.jpg` | 날짜 대표 사진 (선택) | 없으면 `d9-04` 사진 사용 |
| `d9-02.jpg` | 07:25 메이조선 야바초 → 가나야마 | [矢場町駅](https://www.google.com/maps/search/?api=1&query=%E7%9F%A2%E5%A0%B4%E7%94%BA%E9%A7%85) |
| `d9-03.jpg` | 07:45 메이테쓰 공항선 특급 → 센트레아 | [金山駅](https://www.google.com/maps/search/?api=1&query=%E9%87%91%E5%B1%B1%E9%A7%85) |
| `d9-04.jpg` | 08:20 체크인 · 세관 환급 확인 · 출국 심사 | [中部国際空港 第1ターミナル](https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E9%83%A8%E5%9B%BD%E9%9A%9B%E7%A9%BA%E6%B8%AF%20%E7%AC%AC1%E3%82%BF%E3%83%BC%E3%83%9F%E3%83%8A%E3%83%AB) |
| `d9-09.jpg` | 오후 공항 이동 · 오후 항공편 귀국 | [中部国際空港](https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E9%83%A8%E5%9B%BD%E9%9A%9B%E7%A9%BA%E6%B8%AF) |


## 12/4 일정 수정으로 새로 필요한 사진

파일 이름 규칙은 위와 같아요. 8일차 사진은 번호가 바뀌어서 제가 이미 옮겨 두었습니다.

| 파일 이름 | 일정 | 구글 지도에서 찾을 장소 |
|---|---|---|
| `d1-03-opt-1.jpg` | 1일차 숙소 후보 · KOKO HOTEL | [KOKO HOTEL 神戸三宮](https://www.google.com/maps/search/?api=1&query=KOKO%20HOTEL%20%E7%A5%9E%E6%88%B8%E4%B8%89%E5%AE%AE) |
| `d1-05-opt-4.jpg` | 1일차 난킨마치 · 윤윤 야키 쇼롱포 | [YUNYUN 南京町](https://www.google.com/maps/search/?api=1&query=YUNYUN%20%E5%8D%97%E4%BA%AC%E7%94%BA) |
| `d2-02-opt-0.jpg` | 2일차 고베규 런치 · 이시다 본점 | [神戸牛ステーキ Ishida. 本店](https://www.google.com/maps/search/?api=1&query=%E7%A5%9E%E6%88%B8%E7%89%9B%E3%82%B9%E3%83%86%E3%83%BC%E3%82%AD%20Ishida.%20%E6%9C%AC%E5%BA%97) |
| `d2-04-opt-1.jpg` | 2~3일차 숙소 후보 · 알몬트 호텔 교토 | [アルモントホテル京都](https://www.google.com/maps/search/?api=1&query=%E3%82%A2%E3%83%AB%E3%83%A2%E3%83%B3%E3%83%88%E3%83%9B%E3%83%86%E3%83%AB%E4%BA%AC%E9%83%BD) |
| `d4-03-opt-0.jpg` | 4일차 숙소 후보 · 나인 아워스 나고야역 | [ナインアワーズ名古屋駅](https://www.google.com/maps/search/?api=1&query=%E3%83%8A%E3%82%A4%E3%83%B3%E3%82%A2%E3%83%AF%E3%83%BC%E3%82%BA%E5%90%8D%E5%8F%A4%E5%B1%8B%E9%A7%85) |
| `d5-05-opt-0.jpg` | 5일차 숙소 후보 · 쿠사카베 아르메리아 | [下呂温泉 くさかべアルメリア](https://www.google.com/maps/search/?api=1&query=%E4%B8%8B%E5%91%82%E6%B8%A9%E6%B3%89%20%E3%81%8F%E3%81%95%E3%81%8B%E3%81%B9%E3%82%A2%E3%83%AB%E3%83%A1%E3%83%AA%E3%82%A2) |
| `d5-05-opt-1.jpg` | 5일차 숙소 후보 · 보센칸 | [下呂温泉 望川館](https://www.google.com/maps/search/?api=1&query=%E4%B8%8B%E5%91%82%E6%B8%A9%E6%B3%89%20%E6%9C%9B%E5%B7%9D%E9%A4%A8) |
| `d5-05-opt-2.jpg` | 5일차 숙소 후보 · 스이메이칸 | [下呂温泉 水明館](https://www.google.com/maps/search/?api=1&query=%E4%B8%8B%E5%91%82%E6%B8%A9%E6%B3%89%20%E6%B0%B4%E6%98%8E%E9%A4%A8) |
| `d8-02.jpg` | 8일차 09:15 숙소 출발 → JR 비와지마역 | [枇杷島駅](https://www.google.com/maps/search/?api=1&query=%E6%9E%87%E6%9D%B7%E5%B3%B6%E9%A7%85) |
| `d8-04.jpg` | 8일차 10:10 기린맥주 공장 견학 | [キリンビール名古屋工場](https://www.google.com/maps/search/?api=1&query=%E3%82%AD%E3%83%AA%E3%83%B3%E3%83%93%E3%83%BC%E3%83%AB%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B7%A5%E5%A0%B4) |
