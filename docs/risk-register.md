# Risklar registri

**Loyiha:** AgroBoshqaruv  
**Ko‘rib chiqish davri:** har hafta, sprint oxirida to‘liq qayta baholash  
**Risk egasi:** Soxit (loyiha egasi), Aziza (texnik risklar), Bekzod (sinov risklari)

## 1. Baholash shkalasi

Ehtimollik (P): 1 — juda past, 2 — past, 3 — o‘rta, 4 — yuqori, 5 — juda yuqori.  
Ta’sir (I): 1 — ahamiyatsiz, 2 — kichik, 3 — o‘rta, 4 — jiddiy, 5 — halokatli.  
Risk balli: `P × I`.

| Ball | Daraja | Harakat |
|---|---|---|
| 1–4 | Past | Qabul qilish yoki kuzatish |
| 5–9 | O‘rta | Reja tuzish va kuzatish |
| 10–14 | Yuqori | Faol choralar, mas’ul belgilash |
| 15–25 | Kritik | Darhol chora, loyiha rejasini qayta ko‘rish |

## 2. Registr

| ID | Risk | Kategoriya | P | I | Ball | Chora | Egasi | Holat |
|---|---|---|---|---|---|---|---|---|
| R-01 | Brauzer xotirasi tozalanib, ma’lumotlar yo‘qolishi | Texnik | 3 | 4 | 12 | JSON zaxira, ogohlantirish, demo reset | Soxit | Kuzatilmoqda |
| R-02 | Mobil ko‘rinishda jadval va modal buzilishi | Texnik | 3 | 3 | 9 | 360–1440 px testlar, media query | Aziza | Yumshatilgan |
| R-03 | Semestr yuklamasi sabab muddat cho‘zilishi | Tashkiliy | 4 | 3 | 12 | MoSCoW, haftalik nazorat, bufer vaqt | Soxit | Faol |
| R-04 | Talablarning kengayib ketishi (scope creep) | Tashkiliy | 3 | 4 | 12 | Change request, backlogga qo‘shish | Soxit | Faol |
| R-05 | Noto‘g‘ri ma’lumot kiritilishi | Texnik | 3 | 3 | 9 | Majburiy maydonlar, min/max, tasdiqlash | Aziza | Yumshatilgan |
| R-06 | Brauzerlar orasidagi farq | Texnik | 2 | 3 | 6 | Chrome, Firefox, Edge testlari | Bekzod | Yumshatilgan |
| R-07 | CI dependency versiyasi o‘zgarishi | Texnik | 2 | 3 | 6 | Node 20, aniq paket versiyasi | Soxit | Yumshatilgan |
| R-08 | GitHub Pages vaqtincha ishlamasligi | Tashqi | 1 | 4 | 4 | Lokal demo va skrinshotlar | Soxit | Qabul qilingan |
| R-09 | Manba kodining yo‘qolishi | Texnik | 2 | 5 | 10 | GitHub remote, haftalik lokal zaxira | Soxit | Yumshatilgan |
| R-10 | Foydalanuvchi fikrining yetishmasligi | Tashkiliy | 3 | 3 | 9 | 3 nafar foydalanuvchi bilan demo, so‘rovnoma | Aziza | Faol |
| R-11 | Kiritilgan matn orqali XSS | Texnik | 2 | 4 | 8 | `esc()` funksiyasi, xavfsiz shablonlar | Soxit | Yumshatilgan |
| R-12 | Moliyaviy yaxlitlash xatosi | Texnik | 3 | 2 | 6 | Bir xonali aniqlik, test-case | Bekzod | Yumshatilgan |

## 3. Yuqori risklar tahlili

### R-01 — Ma’lumotlarning yo‘qolishi

Ilova ma’lumotlarni faqat brauzer xotirasida saqlaydi. Foydalanuvchi brauzer tarixini tozalasa yoki boshqa qurilmaga o‘tsa, yozuvlar yo‘qoladi. Shu sababli sozlamalar bo‘limida JSON zaxira va tiklash funksiyasi qo‘shildi. Har hafta demo oldidan zaxira fayli yuklab olinadi. Kelgusi versiyada server yoki IndexedDB asosidagi sinxronizatsiya ko‘rib chiqiladi.

### R-03 — Muddat cho‘zilishi

Loyiha o‘quv yuklamasi bilan parallel olib boriladi. Har hafta yakunida bajarilgan ish hajmi tekshiriladi. Agar sprint maqsadining 80 foizidan kami bajarilsa, past prioritetli storylar keyingi sprintga o‘tkaziladi. Gantt diagrammasida 1 haftalik bufer nazarda tutilgan.

### R-04 — Talablarning kengayishi

Yangi g‘oyalar paydo bo‘lganda ular to‘g‘ridan-to‘g‘ri sprintga qo‘shilmaydi. Avval product backlogga yoziladi, ta’siri baholanadi va faqat sprint maqsadiga mos bo‘lsa qabul qilinadi. Bu sprint barqarorligini saqlaydi.

## 4. Risk matritsasi

| Ehtimollik \\ Ta’sir | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| 5 | 5 | 10 | 15 | 20 | 25 |
| 4 | 4 | 8 | 12 | 16 | 20 |
| 3 | 3 | 6 | 9 | 12 | 15 |
| 2 | 2 | 4 | 6 | 8 | 10 |
| 1 | 1 | 2 | 3 | 4 | 5 |

Registrdagi risklar ushbu matritsa bo‘yicha joylashtiriladi. 10 balldan yuqori risklar har hafta alohida muhokama qilinadi.

## 5. Monitoring

- Har dushanba 15 daqiqalik risk ko‘rigi.
- Sprint retrospektivasida risklar qayta baholanadi.
- Yangi risk paydo bo‘lsa, registrga ID beriladi va egasi tayinlanadi.
- CI yoki demo nosozligi yuz bersa, hodisa 24 soat ichida tahlil qilinadi.
