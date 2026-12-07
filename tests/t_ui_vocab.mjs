// 07/12/2026 — Vở Spelling (anh yêu cầu):
//  1  Từ vựng môn Tiếng Anh tự sang Vở Spelling: mỗi chủ đề "Từ vựng: <chủ đề>" thành một bộ ("Môn Tiếng Anh"),
//     ONTAP tự thêm nghĩa + câu ví dụ cho từ còn thiếu (nghĩa đã ghi trong bài giữ nguyên).
//  2  Bài mới thêm từ -> bộ có thêm từ, không tạo bộ trùng. Từ đã xoá khỏi bộ không quay lại. Bộ đã xoá không tự tạo lại.
//  3  "Gõ từ" nhận dòng YÊU CẦU ("5 từ thông dụng về my class"): mỗi dòng một bộ, từ gõ thường thành bộ đầu, lưu xong làm tiếp bộ sau.
//  4  Gõ từ như cũ vẫn chạy (không có dòng yêu cầu).
import { pw, OUT_DIR } from './_env.mjs'
import { useRealFonts } from './fonts.mjs'
const OUT = OUT_DIR
const BASE = process.env.BASE || 'http://localhost:4192'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const browser = await pw.chromium.launch({ headless: true })
const results = {}
const check = (n, c, x = '') => { results[n] = c ? 'PASS' : 'FAIL'; console.log((c ? '  ✓ ' : '  ✗ ') + n + (c || !x ? '' : '  → ' + String(x).slice(0, 500))) }
const RUN = Date.now().toString(36).slice(-4)
const AI_TOKEN = (await (await fetch(BASE + '/api/account', { method: 'POST', headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.43.8.' + (1 + Math.floor(Math.random() * 200)) },
  body: JSON.stringify({ action: 'register', phone: '0993' + String(Date.now()).slice(-6), pass: '12345678', parentName: 'Thử', plan: 1, pin: '1', children: [{ id: 'kV' + RUN, name: 'An', pin: '1', icon: '🦊', grade: 'Lớp 4' }] }) })).json()).token || ''
const KID = 'kidV' + RUN
const MEMK = 'ontap.memory.v2::' + KID, SPK = 'ontap.spelling.v1::' + KID
const concept = (name, details, subject = 'Tiếng Anh') => ({ id: 'c' + Math.random().toString(36).slice(2, 8), name, subject, topic: name, details, difficulty: 'Cơ bản', importance: 'Quan trọng',
  mastery: 0, pts: 0, hist: '', reviews: 0, correct: 0, wrong: 0, learnedOn: new Date().toISOString().slice(0, 10), updatedAt: Date.now(), learnedInApp: true })
const MEM = [concept('Từ vựng: My house', ['bedroom', 'kitchen - nhà bếp', 'sofa']), concept('Thì hiện tại đơn', ['I go to school']), concept('Phân số', ['1/2'], 'Toán')]

const ACC = { username: '09' + KID, password: '1', phone: '09' + KID, parentPass: '1', plan: 1, pin: '3', children: [{ id: KID, name: 'An', pin: '', icon: '🦊', grade: 'Lớp 4' }] }
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
await useRealFonts(ctx)
await ctx.addInitScript(({ ACC, KID, tok, MEMK, MEM }) => {
  if (window.top !== window) return
  if (sessionStorage.getItem('s')) return; sessionStorage.setItem('s', '1'); localStorage.clear()
  localStorage.setItem('ontap.account.v1', JSON.stringify(ACC)); localStorage.setItem('ontap.session.v1', '1'); localStorage.setItem('ontap.activechild.v1', KID)
  localStorage.setItem('ontap.acctoken.v1', tok); localStorage.setItem(MEMK, JSON.stringify(MEM))
}, { ACC, KID, tok: AI_TOKEN, MEMK, MEM })
const page = await ctx.newPage()
const errs = []
page.on('pageerror', (e) => errs.push('pageerror: ' + e.message))
page.on('console', (m) => { if (m.type() === 'error' && !/favicon|fonts\.g|status of 4(09|22)/.test(m.text())) errs.push('console: ' + m.text()) })
let fr = null
async function openSpelling() {
  await page.goto(BASE + '/', { waitUntil: 'networkidle' })
  await page.click('.kh-cta')
  await page.locator('button:has-text("Tiếng Anh")').first().click()
  await page.click('.cr-vocab')
  await page.waitForSelector('iframe.spelling-frame')
  fr = null
  for (let i = 0; i < 50 && !fr; i++) { fr = page.frames().find((x) => x.url().includes('/spelling/')); if (!fr) await sleep(100) }
  await fr.waitForSelector('.home')
}
const lsJ = async (k) => JSON.parse((await page.evaluate((k) => localStorage.getItem(k), k)) || 'null')
const allSets = async () => ((await lsJ(SPK)) || { sets: [] }).sets
const setByName = async (n) => (await allSets()).find((s) => s.name === n)
async function until(fn, ms = 12000) { const t0 = Date.now(); for (;;) { const v = await fn(); if (v || Date.now() - t0 > ms) return v; await sleep(250) } }
async function setMem(mem) { await page.evaluate(({ k, v }) => localStorage.setItem(k, JSON.stringify(v)), { k: MEMK, v: mem }) }

// ======== 1. Từ vựng môn Tiếng Anh tự sang ========
console.log('— 1. Từ vựng môn Tiếng Anh tự sang Vở Spelling')
await openSpelling()
const h1 = await until(async () => { const s = await setByName('My house'); return s && s.words.every((w) => w.vi && w.ex) ? s : null })
const s1 = await setByName('My house')
check('có bộ "My house" (nguồn Môn Tiếng Anh) với đúng 3 từ của bài', !!s1 && s1.source === 'ontap' && s1.words.map((w) => w.w).join(',') === 'bedroom,kitchen,sofa', JSON.stringify(s1))
check('ONTAP tự thêm nghĩa + câu ví dụ; nghĩa đã ghi trong bài ("nhà bếp") giữ nguyên', !!h1 && h1.words.find((w) => w.w === 'kitchen').vi === 'nhà bếp' && /bedroom/.test(h1.words.find((w) => w.w === 'bedroom').ex), JSON.stringify(h1 && h1.words))
check('chỉ chủ đề TỪ VỰNG môn Tiếng Anh mới sang (không có ngữ pháp, không có Toán)', (await allSets()).filter((s) => s.source === 'ontap').length === 1)
check('bộ theo lớp của con (Lớp 4 -> trình độ Lớp 3–5)', s1 && s1.level === 'k35')
await fr.click('[data-act="sets"]').catch(() => {})
await fr.waitForSelector('.setlist', { timeout: 5000 }).catch(() => {})
const listTxt = await fr.textContent('.setlist').catch(() => '')
check('Kho từ ghi rõ "Môn Tiếng Anh"', /My house[\s\S]*Môn Tiếng Anh/.test(listTxt), listTxt)
await page.screenshot({ path: `${OUT}/vocab_sets.png` })

// ======== 2. Bài mới thêm từ / xoá từ / xoá bộ ========
console.log('— 2. Bài mới thêm từ, xoá từ, xoá bộ')
await setMem([concept('Từ vựng: My house', ['bedroom', 'kitchen - nhà bếp', 'sofa', 'garden']), concept('Từ vựng: my house', ['lamp'])])
await openSpelling()
const s2 = await until(async () => { const s = await setByName('My house'); return s && s.words.length === 5 ? s : null })
check('bài mới thêm "garden", "lamp" -> bộ có thêm 2 từ, không tạo bộ trùng', !!s2 && (await allSets()).filter((s) => s.source === 'ontap').length === 1 && s2.words.map((w) => w.w).join(',') === 'bedroom,kitchen,sofa,garden,lamp', JSON.stringify(s2 && s2.words.map((w) => w.w)))
// xoá "sofa" qua giao diện Sửa bộ từ
await fr.click('[data-act="sets"]')
await fr.click(`[data-editset="${s2.id}"]`)
await fr.waitForSelector('#c-rev')
const leftNow = await fr.$$eval('#c-rev .w', (els) => els.map((e) => e.value))
if (leftNow.includes('sofa')) { const i = leftNow.indexOf('sofa'); await fr.click(`[data-del="${i}"]`) }
await fr.click('#c-save')
await sleep(400)
await openSpelling()
await sleep(800)
const s3 = await setByName('My house')
check('từ đã xoá ("sofa") không tự quay lại khi mở lại', !!s3 && !s3.words.some((w) => w.w === 'sofa') && s3.words.length === 4 && s3.ontap === 1, JSON.stringify(s3 && s3.words.map((w) => w.w)))
// xoá cả bộ
await fr.click('[data-act="sets"]')
await fr.click(`[data-editset="${s3.id}"]`)
await fr.click('#c-del'); await fr.click('#c-del-yes')
await sleep(400)
await openSpelling()
await sleep(800)
const vis = await fr.evaluate(() => S.sets.map((s) => s.name))
const tomb = (await allSets()).find((s) => s.id === s3.id)
check('bộ đã xoá không tự tạo lại (chỉ còn dấu "ẩn", không hiện)', !vis.includes('My house') && !!tomb && tomb.hidden === true && tomb.words.length === 0, JSON.stringify({ vis, tomb }))

// ======== 3. Gõ yêu cầu ========
console.log('— 3. "Gõ từ" nhận dòng yêu cầu, mỗi dòng một bộ')
const before = (await allSets()).length
await fr.click('[data-act="new"][data-mode="type"]')
await fr.waitForSelector('#c-text')
check('có gợi ý cách gõ yêu cầu', (await fr.locator('#c-reqhint').count()) === 1)
await fr.fill('#c-text', '- 5 từ thông dụng về my class\n- 6 từ thông dụng về my family\napple, banana')
await fr.click('#c-go')
await fr.waitForSelector('#c-queue', { timeout: 10000 })
await fr.waitForSelector('#c-save:not([disabled])', { timeout: 15000 })
const q1 = await fr.textContent('#c-queue'), w1 = await fr.$$eval('#c-rev .w', (els) => els.map((e) => e.value))
check('bộ 1/3 = các từ gõ thường (apple, banana)', /Bộ 1\/3/.test(q1) && w1.join(',') === 'apple,banana', q1 + ' ' + w1)
await fr.click('#c-save')
await fr.waitForSelector('#c-queue:has-text("Bộ 2/3")', { timeout: 10000 })
await fr.waitForSelector('#c-save:not([disabled])', { timeout: 20000 })
const n2 = await fr.inputValue('#c-name'), w2 = await fr.$$eval('#c-rev .w', (els) => els.length)
check('bộ 2/3: ONTAP chọn 5 từ cho chủ đề "my class" (tên bộ do ONTAP đặt, như mục Theo chủ đề)', !!n2 && w2 === 5, n2 + ' ' + w2)
await page.screenshot({ path: `${OUT}/vocab_queue.png` })
await fr.click('#c-save')
await fr.waitForSelector('#c-queue:has-text("Bộ 3/3")', { timeout: 10000 })
await fr.waitForSelector('#c-save:not([disabled])', { timeout: 20000 })
const n3 = await fr.inputValue('#c-name'), w3 = await fr.$$eval('#c-rev .w', (els) => els.length)
check('bộ 3/3: chủ đề "my family" 6 từ', !!n3 && w3 === 6, n3 + ' ' + w3)
await fr.click('#c-save')
await fr.waitForSelector('.home', { timeout: 10000 })
const after = await allSets()
check('lưu xong cả 3 bộ rồi về trang chính', after.length === before + 3 && after.some((s) => s.topic === 'my class' && s.words.length === 5) && after.some((s) => s.topic === 'my family' && s.words.length === 6), JSON.stringify(after.map((s) => s.name + '/' + s.topic + ':' + s.words.length)))

// ======== 4. Gõ từ như cũ ========
console.log('— 4. Gõ từ như cũ')
await fr.click('[data-act="new"][data-mode="type"]')
await fr.waitForSelector('#c-text')
await fr.fill('#c-text', 'tiger: con hổ\nelephant - con voi\nmonkey')
await fr.click('#c-go')
await fr.waitForSelector('#c-save:not([disabled])', { timeout: 15000 })
const w4 = await fr.$$eval('#c-rev .w', (els) => els.map((e) => e.value))
check('danh sách thường vẫn ra đúng 3 từ, không có dòng "Bộ 1/…"', w4.join(',') === 'tiger,elephant,monkey' && (await fr.locator('#c-queue').count()) === 0, w4.join(','))

check('không lỗi trang', !errs.length, errs.join(' | '))
await browser.close()
const fails = Object.entries(results).filter(([, v]) => v !== 'PASS')
console.log(fails.length ? `\n${fails.length} FAIL` : `\nALL PASS ✓ (${Object.keys(results).length} checks)`)
process.exit(fails.length ? 1 : 0)
