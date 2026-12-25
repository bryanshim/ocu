function dailyReport() {                     // 미처리 문의를 모아 아침 메일로
  const rows = getSheet_().getDataRange().getValues().slice(1);
  const open = rows.filter(r => r[5] === "미처리");
  const count = {};
  open.forEach(r => count[r[3]] = (count[r[3]] || 0) + 1);
  const day = 24 * 60 * 60 * 1000;
  const late = open.filter(r => new Date() - r[0] > day);
  const body = "미처리 문의 " + open.length + "건\n"
    + Object.keys(count).map(k => "- " + k + ": " + count[k] + "건").join("\n")
    + "\n\n24시간 넘은 문의 " + late.length + "건\n"
    + late.map(r => "- " + r[1] + " / " + r[2] + " / " + String(r[4]).slice(0, 40)).join("\n");
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
    "[아침 보고] 미처리 문의 " + open.length + "건", body);
}
function setTrigger() {                      // 한 번만 실행하면 매일 8시대에 자동 발송
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === "dailyReport")
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("dailyReport").timeBased().everyDays(1).atHour(8).create();
}
