/**
 * 나고야 여행 앱 — 정산·입국 기록 저장용 Apps Script
 *
 * 구글 시트에 붙여서 '웹 앱'으로 배포하면 앱이 이 주소로 읽고 씁니다.
 * 시트 탭 세 개(expenses, arrivals, checks)는 처음 실행할 때 자동으로 만들어집니다.
 */

const EXPENSES = 'expenses'
const ARRIVALS = 'arrivals'
const EXP_HEAD = ['id', 'title', 'amount', 'payer', 'participants', 'at', 'by']
const ARR_HEAD = ['member', 'at']
const CHECKS = 'checks'
const CHK_HEAD = ['member', 'item', 'at']

function doGet(e) {
  return json_(listAll_())
}

function doPost(e) {
  const body = JSON.parse(e.postData.contents)
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    if (body.action === 'addExpense') {
      const x = body.expense
      sheet_(EXPENSES, EXP_HEAD).appendRow([
        String(x.id), String(x.title), Number(x.amount), String(x.payer),
        (x.participants || []).join(','), String(x.at), String(x.by || ''),
      ])
    } else if (body.action === 'deleteExpense') {
      deleteWhere_(sheet_(EXPENSES, EXP_HEAD), 0, String(body.id))
    } else if (body.action === 'arrive') {
      const sh = sheet_(ARRIVALS, ARR_HEAD)
      deleteWhere_(sh, 0, String(body.member))
      sh.appendRow([String(body.member), String(body.at)])
    } else if (body.action === 'unarrive') {
      deleteWhere_(sheet_(ARRIVALS, ARR_HEAD), 0, String(body.member))
    } else if (body.action === 'check') {
      const sh = sheet_(CHECKS, CHK_HEAD)
      deleteCheck_(sh, String(body.member), String(body.item))
      sh.appendRow([String(body.member), String(body.item), String(body.at)])
    } else if (body.action === 'uncheck') {
      deleteCheck_(sheet_(CHECKS, CHK_HEAD), String(body.member), String(body.item))
    }
  } finally {
    lock.releaseLock()
  }
  return json_(listAll_())
}

function listAll_() {
  const exp = rows_(sheet_(EXPENSES, EXP_HEAD)).map(function (r) {
    return {
      id: String(r[0]), title: String(r[1]), amount: Number(r[2]), payer: String(r[3]),
      participants: String(r[4]).split(',').filter(String), at: String(r[5]), by: String(r[6] || ''),
    }
  })
  const arr = rows_(sheet_(ARRIVALS, ARR_HEAD)).map(function (r) {
    return { member: String(r[0]), at: String(r[1]) }
  })
  const chk = rows_(sheet_(CHECKS, CHK_HEAD)).map(function (r) {
    return { member: String(r[0]), item: String(r[1]), at: String(r[2]) }
  })
  return { expenses: exp, arrivals: arr, checks: chk }
}

function sheet_(name, head) {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sh = ss.getSheetByName(name)
  if (!sh) {
    sh = ss.insertSheet(name)
    sh.appendRow(head)
    sh.setFrozenRows(1)
  }
  return sh
}

function rows_(sh) {
  const n = sh.getLastRow()
  if (n < 2) return []
  return sh.getRange(2, 1, n - 1, sh.getLastColumn()).getValues()
}

function deleteWhere_(sh, col, value) {
  const rows = rows_(sh)
  for (let i = rows.length - 1; i >= 0; i--) {
    if (String(rows[i][col]) === value) sh.deleteRow(i + 2)
  }
}

function deleteCheck_(sh, member, item) {
  const rows = rows_(sh)
  for (let i = rows.length - 1; i >= 0; i--) {
    if (String(rows[i][0]) === member && String(rows[i][1]) === item) sh.deleteRow(i + 2)
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
