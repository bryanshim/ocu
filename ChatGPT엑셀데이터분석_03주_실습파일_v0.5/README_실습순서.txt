3주차 실습 파일 (ChatGPT엑셀데이터분석)

[1교시]
매출_점검전.xlsx            매출표 점검 (프롬프트 1, 2)
maintenance_앞700줄.csv     캐글 설비 정비 기록 원문, 영어 (프롬프트 3)
설비이력_캐글.xlsx          위 원문에서 55건을 골라 한글로 옮긴 파일

[2교시]
광고비_매출.xlsx            CORREL 함수, 산점도
매출보고서_자동화.xlsx      월별매출 폴더와 함께 C:\실습 폴더에 넣고 매크로를 실행
월별매출 폴더               7, 8, 9월 매출 파일 3개 (매크로, 프롬프트 7)
매크로_붙여넣기용.txt       매크로 코드

[3교시]
홈페이지 폴더               완성된 홈페이지 예시 (프롬프트 5)
매출대시보드.html           매출_정리본.csv를 넣으면 그래프가 나온다 (프롬프트 6, 9)
매출대시보드_목표달성률.html  프롬프트 9의 완성 예시
매출_정리본.csv             틀린 곳을 고친 매출표 243줄 (프롬프트 8, 9)

[4교시]
환율_수입원가계산기.html, 환율_수입원가계산기_마진.html   마진 파일은 프롬프트 10의 완성 예시
그래프실습.ipynb            구글 코랩에서 연다. 설비이력_캐글.xlsx를 함께 올린다
설비이력_캐글.xlsx          프롬프트 11~15
ROI계산기.xlsx              우리 회사 숫자로 ROI 계산
암묵지_점검판정.xlsx, 설비점검.html   규칙표와 현장 점검 안내 (프롬프트 16, 17)
공장실습5.xlsx              공장 실습 5가지
사무실실습5.xlsx            사무실 실습
추가파일 폴더               매출_2026-10.xlsx. 월별매출 폴더에 넣고 매크로를 다시 실행
매출_정리본_10월까지.csv    10월까지 합친 매출표. 매출대시보드_목표달성률.html에 넣는다

[그래프실습.ipynb의 첫 불러오기 칸이 429 오류로 멈출 때]
maintenance_앞700줄.csv를 코랩에 올리고 새 칸에 아래 두 줄을 실행한 다음, 다음 칸으로 간다
    import pandas as pd
    raw = pd.read_csv("maintenance_앞700줄.csv")

[복사해서 쓰는 글]
3주차_프롬프트.txt          슬라이드의 프롬프트 모음

[이 묶음에 없는 파일: 직접 받기]
Example.xlsx, Example_fn.xlsx   교재 "엑셀 데이터 분석 with 챗GPT"(루비페이퍼, 2024) 예제
    https://github.com/jasonyim2/book4 의 Ch11 폴더. 받는 방법은 2주차 1교시 참조
부산광역시_치킨(통닭)집 현황, 전국약국표준데이터   공공데이터포털(https://www.data.go.kr)에서 검색

출처: Kaggle Industrial Maintenance Synthetic Dataset (Apache 2.0, 가상 데이터)
      https://www.kaggle.com/datasets/jvachier/industrial-maintenance-synthetic-dataset
나머지 매출, 회사, 가격 자료는 실습용으로 만든 가상 자료입니다.

실습 파일 받는 곳: https://github.com/bryanshim/ocu
