#!/usr/bin/env node
/**
 * AgroBoshqaruv uchun yengil smoke test.
 * Tashqi paketlarsiz ishlaydi: HTML tuzilmasi va JavaScript sintaksisini tekshiradi.
 */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const file = path.join(root, "index.html");
const failures = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

if (!fs.existsSync(file)) {
  console.error("index.html topilmadi");
  process.exit(1);
}

const html = fs.readFileSync(file, "utf8");

check(html.startsWith("<!DOCTYPE html>"), "DOCTYPE e’loni yo‘q");
check(/<html[^>]+lang="uz"/.test(html), "html lang=\"uz\" atributi yo‘q");
check(/<meta[^>]+name="viewport"/.test(html), "viewport meta tegi yo‘q");
check(/<title>[^<]+<\/title>/.test(html), "title tegi yo‘q");
check(html.includes("AgroBoshqaruv"), "Ilova nomi topilmadi");

const requiredIds = [
  "page-dashboard",
  "page-fields",
  "page-crops",
  "page-harvest",
  "page-machinery",
  "page-finance",
  "page-reports",
  "page-settings",
  "fieldsBody",
  "cropsBody",
  "harvestBody",
  "financeBody",
  "machineryGrid",
  "chartFinance",
  "chartFields"
];

requiredIds.forEach((id) => {
  check(html.includes(`id="${id}"`), `#${id} elementi yo‘q`);
});

const navCount = (html.match(/class="nav-item/g) || []).length;
check(navCount === 8, `Navigatsiyada 8 ta bo‘lim kutilgan, ${navCount} ta topildi`);

check(!/<script[^>]+src=/i.test(html), "Tashqi script fayli ulangan");
check(!/<link[^>]+rel=["']stylesheet/i.test(html), "Tashqi CSS fayli ulangan");
check(!/https?:\/\/[^"']+\.js/i.test(html), "Tashqi JavaScript manbasi topildi");

const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
check(Boolean(scriptMatch), "Inline script topilmadi");
if (scriptMatch) {
  try {
    // Sintaksisni tekshiradi, kodni bajarmaydi.
    new Function(scriptMatch[1]);
  } catch (error) {
    failures.push("JavaScript sintaksis xatosi: " + error.message);
  }
}

const openBraces = (html.match(/{/g) || []).length;
const closeBraces = (html.match(/}/g) || []).length;
check(Math.abs(openBraces - closeBraces) < 3, "CSS/JS qavslari muvozanati buzilgan");

check(html.includes("localStorage"), "localStorage ishlatilmagan");
check(html.includes("Fermer xo‘jaligi"), "Fermer xo‘jaligi matni yo‘q");
check(html.includes("function exportHarvestCSV()"), "Hosil CSV eksporti funksiyasi yo‘q");
check(html.includes("agroboshqaruv-hosil-"), "Hosil CSV fayl nomi topilmadi");
check(
  html.includes('replace(/[\\r\\n]+/g, " ")'),
  "CSV izohidagi yangi qatorlar tozalanmaydi"
);

if (failures.length) {
  console.error("Smoke test muvaffaqiyatsiz:");
  failures.forEach((failure) => console.error(" - " + failure));
  process.exit(1);
}

console.log("Smoke test muvaffaqiyatli o‘tdi.");
console.log(`Fayl hajmi: ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB`);
console.log(`Bo‘limlar: 8 ta, nav elementlari: ${navCount} ta`);
console.log(`Tekshirilgan ID lar: ${requiredIds.length} ta`);
