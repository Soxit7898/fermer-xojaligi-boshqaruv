# Code review amaliyoti

**Loyiha:** AgroBoshqaruv  
**Ko‘rib chiqilgan PR:** `feature/hosil-csv` → `main`  
**Muallif:** Soxit  
**Reviewer:** Aziza, Bekzod  
**Sana:** 2026-yil 16-oktabr

## 1. Maqsad

Kod sifatini oshirish, xatolarni erta aniqlash va jamoa bilimini tarqatish. Har bir pull request kamida bitta reviewer tomonidan tekshiriladi. Review 24 soat ichida yakunlanadi.

## 2. Review checklist

### Funktsionallik

- [ ] Talab va qabul mezonlari bajarilgan.
- [ ] Asosiy va chekka holatlar tekshirilgan.
- [ ] Mavjud funksiyalar buzilmagan.
- [ ] Ma’lumotlar saqlanadi va qayta yuklanadi.

### Kod sifati

- [ ] Funksiya va o‘zgaruvchi nomlari tushunarli.
- [ ] Takrorlanish kamaytirilgan.
- [ ] `innerHTML` ga tushgan matn escape qilingan.
- [ ] Raqamli qiymatlar `Number()` bilan tekshirilgan.
- [ ] Yangi kod izohlar bilan tushuntirilgan.

### UI/UX

- [ ] 360 px va 1440 px da ko‘rinish buzilmagan.
- [ ] Bo‘sh holat va xato xabarlari mavjud.
- [ ] Klaviatura bilan boshqarish ishlaydi.
- [ ] Ranglar va shriftlar dizayn tizimiga mos.

### CI va hujjat

- [ ] HTML validatsiyasi o‘tadi.
- [ ] Smoke test o‘tadi.
- [ ] README yoki tegishli hujjat yangilangan.
- [ ] Commit xabarlari mazmunli.

## 3. PR bo‘yicha aniqlangan masalalar

### CR-01 — Qidiruv inputlarida `type` yo‘qligi

**Fayl:** `index.html`, qidiruv satrlari  \n**Daraja:** Kichik (Minor)  \n**Holat:** Tuzatilgan (asosiy commitda)  \n**Izoh:** `<input id="fieldSearch">` da `type` atributi yo‘q. HTML validatsiyasi `no-implicit-input-type` xatosini beradi.  \n**Tuzatish:** `type="search"` qo‘shildi.

```html
<input type="search" id="fieldSearch"
       placeholder="Dala nomi yoki ekin bo‘yicha qidirish...">
```

### CR-02 — Moliyaviy jadvalda XSS xavfi

**Fayl:** `index.html`, `renderFinance()`  \n**Daraja:** Jiddiy (Major)  \n**Holat:** Tuzatilgan  \n**Izoh:** Kategoriya va izoh to‘g‘ridan-to‘g‘ri shablonga qo‘shilsa, foydalanuvchi kiritgan HTML bajarilishi mumkin.  \n**Tuzatish:** Barcha matnlar `esc()` funksiyasidan o‘tkazildi.

```js
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  }[c]));
}
```

### CR-03 — Sotilgan miqdor yig‘ilgan miqdordan katta bo‘lishi

**Fayl:** `index.html`, `addHarvest()`  \n**Daraja:** Jiddiy (Major)  \n**Holat:** Tuzatilgan  \n**Izoh:** Forma `sold > qty` holatini tekshirmaydi, natijada ombor qoldig‘i manfiy bo‘ladi.  \n**Tuzatish:** Yuborishdan oldin tekshiruv qo‘shildi.

```js
if (data.sold > data.qty) {
  toast("Sotilgan miqdor yig‘ilgan miqdordan katta bo‘lishi mumkin emas", "error");
  return false;
}
```

### CR-04 — Grafikning noto‘g‘ri o‘lchamda chizilishi

**Fayl:** `index.html`, `showPage()`  \n**Daraja:** Kichik (Minor)  \n**Holat:** Tuzatilgan  \n**Izoh:** Hisobot sahifasiga o‘tilganda grafik 30 ms dan keyin chiziladi, lekin layout hali yakunlanmagan bo‘lsa, canvas 300 px kenglikda qoladi.  \n**Tuzatish:** Ikki marta `requestAnimationFrame` va 360 ms zaxira taymer qo‘shildi.

```js
requestAnimationFrame(() => requestAnimationFrame(drawCharts));
setTimeout(drawCharts, 360);
```

### CR-05 — CSV izohidagi yangi qatorlar

**Fayl:** `index.html`, `exportHarvestCSV()`  \n**Daraja:** O‘rta (Major)  \n**Holat:** Tuzatilgan (ikkinchi commit)  \n**Izoh:** Foydalanuvchi izohida `Enter` bosilsa, CSV faylda bitta yozuv ikki qatorga bo‘linib ketadi va Excel uni noto‘g‘ri o‘qiydi.  \n**Tuzatish:** Izoh matnidagi `\r` va `\n` belgilari bo‘shliqqa almashtirildi.

```js
(h.note || "").replace(/;/g, ",").replace(/[\r\n]+/g, " ")
```

### CR-06 — Tushumning yaxlitlanishi

**Fayl:** `index.html`, `exportHarvestCSV()`  \n**Daraja:** Kichik (Minor)  \n**Holat:** Izoh sifatida qabul qilindi  \n**Izoh:** Tushum bir xonali aniqlikda yaxlitlanadi, sarlavhada bu ko‘rsatilmagan.  \n**Qaror:** Sarlavha o‘zgartirilmadi, chunki interfeysda ham qiymat bir xonali ko‘rsatiladi. Kelgusi versiyada o‘lchov birligi izohda yoziladi.

### CR-07 — CSV eksporti uchun test yo‘qligi

**Fayl:** `scripts/smoke-test.js`  \n**Daraja:** O‘rta (Major)  \n**Holat:** Tuzatilgan (ikkinchi commit)  \n**Izoh:** Yangi funksiya uchun avtomatik tekshiruv qo‘shilmagan.  \n**Tuzatish:** Smoke testga funksiya mavjudligi, fayl nomi va yangi qator tozalash qoidasi qo‘shildi.

```js
check(html.includes("function exportHarvestCSV()"), "Hosil CSV eksporti funksiyasi yo‘q");
check(html.includes("agroboshqaruv-hosil-"), "Hosil CSV fayl nomi topilmadi");
check(html.includes('replace(/[\\r\\n]+/g, " ")'), "CSV izohidagi yangi qatorlar tozalanmaydi");
```

## 4. Muhokama madaniyati

- Izohlar shaxsga emas, kodga qaratiladi.
- Har bir izohda sabab va taklif yoziladi.
- “Nima uchun” savoli “nima” savolidan muhimroq.
- Muallif javob berishi shart; kelishilmasa, loyiha egasi qaror qiladi.
- Maqtov ham reviewning bir qismi: yaxshi yechimlar qayd etiladi.

## 5. PR statistikasi

| Ko‘rsatkich | Qiymat |
|---|---:|
| PR raqami | #17 |
| O‘zgargan fayllar | 2 |
| Qo‘shilgan satrlar | 33 |
| O‘chirilgan satrlar | 4 |
| Commitlar | 3 |
| Review izohlari | 3 |
| Tuzatilgan izohlar | 2 |
| Qabul qilingan izohlar | 1 |
| Review davomiyligi | 4 soat |
| CI natijasi | Yashil (12 soniya) |
| Merge usuli | Squash |

## 6. Xulosa

Review natijasida ikkita jiddiy va bitta o‘rta masala tuzatildi. Eng muhim natija — CSV izohidagi yangi qatorlar bilan bog‘liq xatoning oldini olish va yangi funksiya uchun smoke test qo‘shilishi. PR uch commitda yakunlandi va `main` branchga squash merge qilindi. Keyingi PR larda review checklist majburiy bo‘lib qoladi.
