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

## 3. Aniqlangan masalalar

### CR-01 — Qidiruv inputlarida `type` yo‘qligi

**Fayl:** `index.html`, qidiruv satrlari  
**Daraja:** Kichik (Minor)  
**Izoh:** `<input id="fieldSearch">` da `type` atributi yo‘q. HTML validatsiyasi `no-implicit-input-type` xatosini beradi.  
**Tuzatish:** `type="search"` qo‘shildi.

```html
<input type="search" id="fieldSearch"
       placeholder="Dala nomi yoki ekin bo‘yicha qidirish...">
```

### CR-02 — Moliyaviy jadvalda XSS xavfi

**Fayl:** `index.html`, `renderFinance()`  
**Daraja:** Jiddiy (Major)  
**Izoh:** Kategoriya va izoh to‘g‘ridan-to‘g‘ri shablonga qo‘shilsa, foydalanuvchi kiritgan HTML bajarilishi mumkin.  
**Tuzatish:** Barcha matnlar `esc()` funksiyasidan o‘tkazildi.

```js
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  }[c]));
}
```

### CR-03 — Sotilgan miqdor yig‘ilgan miqdordan katta bo‘lishi

**Fayl:** `index.html`, `addHarvest()`  
**Daraja:** Jiddiy (Major)  
**Izoh:** Forma `sold > qty` holatini tekshirmaydi, natijada ombor qoldig‘i manfiy bo‘ladi.  
**Tuzatish:** Yuborishdan oldin tekshiruv qo‘shildi.

```js
if (data.sold > data.qty) {
  toast("Sotilgan miqdor yig‘ilgan miqdordan katta bo‘lishi mumkin emas", "error");
  return false;
}
```

### CR-04 — Grafikning noto‘g‘ri o‘lchamda chizilishi

**Fayl:** `index.html`, `showPage()`  
**Daraja:** Kichik (Minor)  
**Izoh:** Hisobot sahifasiga o‘tilganda grafik 30 ms dan keyin chiziladi, lekin layout hali yakunlanmagan bo‘lsa, canvas 300 px kenglikda qoladi.  
**Tuzatish:** Ikki marta `requestAnimationFrame` va 360 ms zaxira taymer qo‘shildi.

```js
requestAnimationFrame(() => requestAnimationFrame(drawCharts));
setTimeout(drawCharts, 360);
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
| O‘zgargan fayllar | 3 |
| Qo‘shilgan satrlar | 48 |
| O‘chirilgan satrlar | 6 |
| Review izohlari | 4 |
| Tuzatilgan izohlar | 4 |
| Review davomiyligi | 5 soat |
| CI natijasi | Yashil |

## 6. Xulosa

Review natijasida ikkita jiddiy va ikkita kichik masala tuzatildi. Eng muhim natija — XSS himoyasi va hosil miqdori validatsiyasi. Keyingi PR larda review checklist majburiy bo‘lib qoladi.
