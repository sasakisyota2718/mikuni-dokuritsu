// 『三國、独立するってよ。』みんなでつついた回数カウンター
// script.google.com に貼り付けて「ウェブアプリ」としてデプロイする（アクセス：全員）
function doGet(e) { return handle_(e && e.parameter && e.parameter.add); }
function doPost(e) {
  var add = (e && e.parameter && e.parameter.add) || (e && e.postData && e.postData.contents);
  return handle_(add);
}
function handle_(raw) {
  var n = Math.max(0, Math.min(50, parseInt(raw, 10) || 0)); // 1回の送信は最大50まで
  var lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    var props = PropertiesService.getScriptProperties();
    var total = parseInt(props.getProperty('pokes') || '0', 10) + n;
    if (n) props.setProperty('pokes', String(total));
    return ContentService.createTextOutput(JSON.stringify({ total: total }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
