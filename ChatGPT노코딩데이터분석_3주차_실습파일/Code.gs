const HEAD = ["접수일시", "이름", "연락처", "분류", "내용", "처리상태"];
const RULES = { "견적": ["견적", "단가", "가격", "얼마"],
                "배송": ["배송", "도착", "언제 와"],
                "교환·반품": ["반품", "교환", "환불", "불량"] };
function getSheet_() {                       // '문의' 시트가 없으면 만들기
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName("문의");
  if (!sh) { sh = ss.insertSheet("문의"); sh.appendRow(HEAD); }
  return sh;
}
function classify_(text) {                   // 단어 규칙으로 분류
  for (const name in RULES)
    if (RULES[name].some(w => text.includes(w))) return name;
  return "기타(직접 확인)";
}
function doGet() {                           // 홈페이지 보여 주기
  return HtmlService.createHtmlOutputFromFile("index").setTitle("샘플상사")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}
function saveInquiry(f) {                    // 문의 저장 + 담당자에게 메일
  const cut = (v, n) => String(v || "").trim().slice(0, n);
  const name = cut(f.name, 30), tel = cut(f.tel, 30), text = cut(f.text, 1000);
  if (!name || !tel || !text || f.agree !== true) throw new Error("필수 항목을 확인해 주세요.");
  const kind = classify_(text);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);                      // 동시에 접수돼도 차례대로 저장
  try {
    getSheet_().appendRow([new Date(), "'" + name, "'" + tel, kind, "'" + text, "미처리"]);
  } finally { lock.releaseLock(); }
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
    "[새 문의] " + kind + " - " + name, "연락처: " + tel + "\n\n" + text);
  return kind;
}
