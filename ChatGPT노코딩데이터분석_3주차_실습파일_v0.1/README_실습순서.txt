3주차 실습 파일

[드라이브 OCU/ChatGPT/Week3 폴더에 먼저 올릴 파일]
SeoulBikeData.csv       서울 자전거 대여 기록. 캐글에서 직접 받은 파일과 같다 (실습 1, 실습 3)
매출_점검전.xlsx        매출표 점검과 분석 (응용 ⑥, 프롬프트 9, 11, 14)
광고비_매출.xlsx        광고비와 매출 (응용 ⑥)
홈페이지_가격표.html    가격표로 견적서 채우기 (응용 ⑥)
암묵지_점검판정.xlsx    반장에게 들은 규칙표 (응용 ⑤)
회수데이터.csv          openFDA 식품 회수 기록 90건. 인터넷 접속이 안 될 때 사용 (응용 ④)
설비이력_캐글.xlsx      캐글 설비 정비 기록 55건, 설비표, 시험 질문 20개 (응용 ⑦)

[실습 중에 만들어지는 파일. 앞 셀을 건너뛸 때만 Week3 폴더에 올린다]
주문파일 폴더           9~11월 주문 CSV 3개. 응용 ①의 셀 1이 만드는 파일과 같다. 폴더째 올린다
매출_정리본.csv         응용 ⑥의 점검 셀이 만드는 파일과 같다. 매출대시보드.html에 넣는다
maintenance_앞700줄.csv 응용 ⑦의 설비 1 셀이 429 오류로 멈출 때 쓴다. 새 셀에 아래 두 줄을 실행하고 설비 2 셀로 간다
    import pandas as pd
    raw = pd.read_csv("/content/drive/MyDrive/OCU/ChatGPT/Week3/maintenance_앞700줄.csv")

[ChatGPT에 붙이는 자료]
업무메모.txt            업무 메모 15개 (응용 ④, 프롬프트 3~7)

[코랩]
3주차_실습.ipynb        [노트 업로드]로 연다. 드라이브 연결 셀을 먼저 실행하고 필요한 응용을 고른다.
3주차_프롬프트.txt      슬라이드의 프롬프트를 복사하기 좋게 모은 파일. 슬라이드 번호는 PPT v0.5 기준

[홈페이지와 문의 접수]
index.html              홈페이지 화면. Apps Script에서 HTML 파일 index로 붙여넣기 (응용 ②)
Code.gs                 문의 저장, 분류, 메일 (응용 ③)
Daily.gs                매일 아침 미처리 문의 메일. setTrigger를 한 번 실행 (응용 ③)

[두 번 눌러 여는 웹페이지]
매출대시보드.html       매출_정리본.csv를 넣으면 그래프가 나온다 (응용 ⑥)
견적계산기.html         수량을 넣으면 합계가 나온다 (응용 ⑧)

[에이전트 실습]
청구목록.xlsx, 입금목록.xlsx   뮤즈에 올릴 파일 (응용 ⑧, 프롬프트 13)

출처: Seoul Bike Sharing Demand, Easwaramoorthy, S. (2020), UCI Machine Learning Repository (CC BY 4.0)
      https://doi.org/10.24432/C5F62R
      Kaggle Industrial Maintenance Synthetic Dataset (Apache 2.0, 가상 데이터)
      https://www.kaggle.com/datasets/jvachier/industrial-maintenance-synthetic-dataset
      openFDA https://open.fda.gov/apis/food/enforcement

실습 파일 받는 곳: https://github.com/bryanshim/ocu
