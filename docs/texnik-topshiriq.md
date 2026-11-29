# Texnik topshiriq

**Loyiha nomi:** AgroBoshqaruv — fermer xo‘jaligini boshqarish tizimi  
**Loyiha kodi:** AGB-2026  
**Buyurtmachi:** Urganch tumanidagi “Istiqlol” fermer xo‘jaligi (o‘quv loyihasi doirasida)  
**Ijrochi:** Yusupov Soxit Umorjon o‘g‘li, UrDU KIDT yo‘nalishi, 236-guruh  
**Hujjat versiyasi:** 1.0  
**Tuzilgan sana:** 2026-yil 15-sentabr  
**Oxirgi tahrir:** 2026-yil 10-noyabr

---

## 1. Umumiy ma’lumot

### 1.1. Loyiha maqsadi

Fermer xo‘jaligida yer maydonlari, ekinlar, hosil, texnika va moliyaviy operatsiyalar bo‘yicha ma’lumotlarni yagona elektron tizimda yuritish hamda boshqaruv qarorlarini tez qabul qilish uchun qulay vosita yaratish.

### 1.2. Loyiha vazifalari

1. Dalalar va ularning agrotexnik xususiyatlarini hisobga olish.
2. Ekin ekish rejasi va kutilayotgan hosilni kuzatish.
3. Hosil yig‘imi, sotuv va ombor qoldig‘ini hisoblash.
4. Texnika parki holati va texnik xizmat muddatlarini nazorat qilish.
5. Daromad va xarajatlarni kategoriyalar bo‘yicha qayd etish.
6. Mavsumiy hisobotlarni shakllantirish va eksport qilish.
7. Ma’lumotlarni brauzerda xavfsiz saqlash va zaxiralash.

### 1.3. Loyiha doirasi

**Kiradi:**

- bitta foydalanuvchi uchun mo‘ljallangan mahalliy web ilova;
- beshta asosiy ma’lumot to‘plami ustida CRUD amallari;
- analitik panel, grafiklar va chop etiladigan hisobot;
- CSV va JSON formatidagi eksport;
- GitHub Pages orqali onlayn demo;
- GitHub Actions asosidagi CI tekshiruvi.

**Kirmaydi:**

- ko‘p foydalanuvchili autentifikatsiya va rolga asoslangan kirish;
- server tomoni va markazlashgan ma’lumotlar bazasi;
- real vaqtdagi ob-havo, sun’iy yo‘ldosh yoki IoT integratsiyasi;
- bank yoki buxgalteriya tizimlari bilan avtomatik integratsiya;
- mobil ilova (web ilova mobil brauzerda moslashadi).

---

## 2. Foydalanuvchilar va manfaatdor tomonlar

| Foydalanuvchi | Roli | Asosiy ehtiyoji |
|---|---|---|
| Fermer xo‘jaligi rahbari | Mahsulot egasi | Yer, hosil va foyda bo‘yicha yig‘ma ko‘rsatkichlar |
| Agronom | Ma’lumot kiritish | Ekin maydoni, ekish sanasi va kutilayotgan hosil |
| Ombor mudiri | Hisob yuritish | Yig‘ilgan, sotilgan va qolgan mahsulot |
| Mexanik | Texnika nazorati | Ta’mir, yoqilg‘i va xizmat muddatlari |
| Buxgalter | Moliya nazorati | Daromad, xarajat va rentabellik |
| O‘qituvchi | Loyiha qabul qiluvchi | TT, hujjatlar, demo va CI natijalari |

---

## 3. Funktsional talablar

| ID | Talab | Prioritet | Qabul mezoni |
|---|---|---|---|
| FR-01 | Boshqaruv panelida yer maydoni, ekin maydoni, yalpi hosil va sof foyda ko‘rsatkichlari chiqariladi | Yuqori | Ko‘rsatkichlar ma’lumotlar o‘zgarganda avtomatik yangilanadi |
| FR-02 | Daromad va xarajatning oylik dinamikasi grafik ko‘rinishida beriladi | Yuqori | 12 oy bo‘yicha ikkita qator va izohlar ko‘rinadi |
| FR-03 | Yer maydonlarini qo‘shish, tahrirlash va o‘chirish mumkin | Yuqori | Barcha maydonlar validatsiyadan o‘tadi, o‘zgarish saqlanadi |
| FR-04 | Dalalarni nomi, tuproq turi va ekin bo‘yicha qidirish mumkin | O‘rta | Qidiruv natijasi jadvalda darhol yangilanadi |
| FR-05 | Ekinlar bo‘yicha maydon, ekilgan sana va kutilayotgan hosil yuritiladi | Yuqori | Ekin dala bilan bog‘lanadi, maydon raqamli bo‘ladi |
| FR-06 | Hosil yig‘imi, sotilgan miqdor, narx va tushum hisoblanadi | Yuqori | Tushum = sotilgan miqdor × narx |
| FR-07 | Texnika parki ro‘yxati, holati, yoqilg‘i zaxirasi va xizmat sanasi ko‘rsatiladi | Yuqori | Har bir texnika kartasida holat va foiz ko‘rinadi |
| FR-08 | Daromad va xarajat yozuvlarini qo‘shish, tahrirlash va filtrlash mumkin | Yuqori | “Daromad” filtri faqat kirimlarni ko‘rsatadi |
| FR-09 | Hisobotlar bo‘limida ekinlar bo‘yicha tushum va xarajatlar tarkibi grafiklari beriladi | O‘rta | Grafiklar haqiqiy ma’lumotlardan quriladi |
| FR-10 | Moliyaviy hisobotni CSV formatida yuklab olish mumkin | O‘rta | Fayl Excelda ochiladi, ustunlar to‘g‘ri |
| FR-11 | Ma’lumotlarni JSON faylga zaxiralash va qayta tiklash mumkin | O‘rta | Tiklangan ma’lumotlar barcha bo‘limlarda aks etadi |
| FR-12 | Demo ma’lumotlarni bir tugma bilan qayta yuklash mumkin | Past | Tasdiqlash oynasidan keyin boshlang‘ich holat qaytadi |
| FR-13 | Interfeys 360 px dan katta ekranlarda qulay ishlaydi | Yuqori | Mobil menyu, bir ustunli kartalar va gorizontal jadval |
| FR-14 | Hisobotni brauzer orqali chop etish mumkin | Past | Chop etishda menyu va tugmalar yashiriladi |
| FR-15 | Ma’lumotlar sahifa yangilangandan keyin saqlanib qoladi | Yuqori | `localStorage` dan avtomatik o‘qiladi |
| FR-16 | Majburiy maydonlar va raqamli chegaralar tekshiriladi | Yuqori | Noto‘g‘ri kiritishda forma yuborilmaydi |
| FR-17 | Bo‘sh holatlar, xatolar va muvaffaqiyatli amallar uchun xabarlar ko‘rsatiladi | O‘rta | Toast va bo‘sh jadval holati mavjud |
| FR-18 | Ilova GitHub Pages orqali ochiq demo sifatida ishlaydi | Yuqori | Havola brauzerda 200 javob qaytaradi |

---

## 4. Nofunksional talablar

| ID | Talab | Mezon |
|---|---|---|
| NFR-01 | Unumdorlik | Birinchi render 1 soniyadan, oddiy amallar 100 ms dan tez bajariladi |
| NFR-02 | Moslik | Chrome, Firefox, Edge va Safari ning oxirgi versiyalari |
| NFR-03 | Moslashuvchanlik | 360, 768, 1024 va 1440 px kengliklarda tekshirilgan |
| NFR-04 | Til va uslub | O‘zbek lotin yozuvi, rasmiy-uslubiy ohang, izchil rang palitrasi |
| NFR-05 | Qulaylik | Kontrast nisbati 4.5:1 dan past emas, klaviatura bilan boshqarish |
| NFR-06 | Xavfsizlik | Tashqi tarmoqqa ma’lumot yuborilmaydi, matnlar HTML-escape qilinadi |
| NFR-07 | Ishonchlilik | `localStorage` xatosi ilovani to‘xtatmaydi, zaxira varianti mavjud |
| NFR-08 | O‘rnatish | Build bosqichisiz, bitta HTML fayl bilan ishlaydi |
| NFR-09 | Hujjatlashtirish | README, TT va foydalanuvchi yo‘riqnomasi mavjud |
| NFR-10 | Sinov | CI har bir push va pull requestda HTML hamda smoke testni bajaradi |

---

## 5. Ma’lumotlar modeli

### 5.1. Asosiy to‘plamlar

| To‘plam | Maydonlar | Izoh |
|---|---|---|
| `fields` | id, name, area, soil, irrigation, crop, status, note | Yer maydoni |
| `crops` | id, name, fieldId, area, planted, expected, status, note | Ekin yozuvi |
| `harvests` | id, cropId, date, qty, sold, price, quality, note | Hosil va sotuv |
| `machinery` | id, name, type, plate, year, status, fuel, service, note | Texnika |
| `finance` | id, type, category, date, amount, note | Daromad yoki xarajat |

### 5.2. Bog‘lanishlar

- `crops.fieldId` → `fields.id` (ko‘pdan bittaga).
- `harvests.cropId` → `crops.id` (ko‘pdan bittaga).
- `finance` yozuvlari mustaqil, `type` qiymati `income` yoki `expense`.
- O‘chirilgan yozuvga bog‘langan elementlar “—” ko‘rinishida chiqadi, ma’lumot yo‘qolmaydi.

### 5.3. Saqlash

Barcha to‘plamlar bitta JSON obyekt sifatida `localStorage` kalitida saqlanadi:

```json
{
  "fields": [],
  "crops": [],
  "harvests": [],
  "machinery": [],
  "finance": []
}
```

---

## 6. Interfeys talablari

### 6.1. Sahifalar

| Sahifa | Vazifasi |
|---|---|
| Boshqaruv paneli | KPI, grafiklar, so‘nggi operatsiyalar, texnika holati |
| Yer maydonlari | Dalalar jadvali, qidiruv, CRUD |
| Ekinlar | Ekin rejasi, maydon va kutilayotgan hosil |
| Hosil | Yig‘im, sotuv, ombor va tushum |
| Texnika | Mashina kartalari, holat va yoqilg‘i |
| Moliya | Daromad/xarajat yozuvlari va filtrlar |
| Hisobotlar | Analitika, oylik jadval, CSV, chop etish |
| Sozlamalar | Zaxira, tiklash, demo reset, ilova ma’lumoti |

### 6.2. Dizayn

- Asosiy ranglar: to‘q yashil `#14532d`, yashil `#16a34a`, och yashil `#a3e635`.
- Fon: `#f5f8f2`, kartalar: oq, chegara: `#e3e9e1`.
- Shrift: tizim shriftlari (`Segoe UI`, `system-ui`).
- Burchak radiusi: 10–18 px, soyalar yumshoq.
- Holat belgilari: yashil — faol, sariq — ta’mirda, ko‘k — kutishda, kulrang — yakunlangan.

---

## 7. Qabul qilish mezonlari

Loyiha quyidagi shartlar bajarilganda qabul qilinadi:

1. Barcha sakkiz bo‘lim ochiladi va xatosiz ishlaydi.
2. Har bir CRUD amali saqlanadi va sahifa yangilanganda tiklanadi.
3. Hisob-kitoblar (tushum, foyda, rentabellik) qo‘lda hisoblangan qiymatlarga mos keladi.
4. Mobil ko‘rinishda gorizontal skroll faqat jadvallarda kuzatiladi.
5. HTML validatsiyasi va smoke test CI da muvaffaqiyatli o‘tadi.
6. GitHub Pages havolasi ochiladi va demo ma’lumotlar yuklanadi.
7. TT, README, 7 ta laboratoriya hujjati va loyiha artefaktlari repo da mavjud.

---

## 8. Cheklovlar va taxminlar

- Tizim bitta foydalanuvchi uchun mo‘ljallangan; bir vaqtda bir nechta qurilmada ishlash sinxronizatsiya qilinmaydi.
- `localStorage` hajmi brauzerga qarab 5–10 MB bilan cheklangan.
- Ma’lumotlar brauzer tozalanmaguncha saqlanadi; muhim ma’lumotlar JSON zaxira orqali saqlanishi kerak.
- Real ob-havo va bozor narxlari integratsiyasi keyingi versiyaga rejalashtirilgan.
- Demo ma’lumotlar o‘quv maqsadida yaratilgan, haqiqiy xo‘jalik hisoboti emas.

---

## 9. Bosqichlar va muddatlar

| Bosqich | Muddat | Natija |
|---|---|---|
| Tahlil va TT | 15–21 sentabr 2026 | Tasdiqlangan texnik topshiriq |
| Loyihalash | 22–27 sentabr 2026 | Wireframe, ma’lumot modeli |
| Sprint 1 | 28 sentabr – 11 oktabr 2026 | Yer, ekin, hosil, moliya asoslari |
| Sprint 2 | 19 oktabr – 1 noyabr 2026 | Texnika, hisobot, sozlamalar |
| Sinov va tuzatish | 2–8 noyabr 2026 | Test natijalari, bug-fix |
| Hujjatlashtirish | 9–22 noyabr 2026 | 7 ta laboratoriya ishi, README |
| Himoya | 29 noyabr 2026 | Demo va taqdimot |

---

## 10. Xatarlar

| Xatar | Ehtimoli | Ta’siri | Chora |
|---|---|---|---|
| Talablarning o‘zgarishi | O‘rta | O‘rta | Sprint boshida backlogni qayta ko‘rib chiqish |
| Brauzer xotirasining tozalanishi | O‘rta | Yuqori | JSON zaxira va ogohlantirish |
| Mobil moslikdagi nuqsonlar | O‘rta | O‘rta | Har sprintda 360 px test |
| Vaqt yetishmasligi | Yuqori | O‘rta | Prioritetlarni MoSCoW bo‘yicha kesish |
| CI muhitidagi farq | Past | O‘rta | Node 20 va qat’iy versiyalarni belgilash |

---

## 11. Topshiriladigan materiallar

1. `index.html` — yakka sahifali ishlaydigan ilova.
2. GitHub repozitoriyasi va GitHub Pages demo havolasi.
3. Texnik topshiriq (ushbu hujjat).
4. 7 ta laboratoriya ishi (DOCX).
5. README, litsenziya va CI konfiguratsiyasi.
6. Test natijalari va skrinshotlar.

---

## 12. Atamalar

| Atama | Izoh |
|---|---|
| KPI | Asosiy samaradorlik ko‘rsatkichi |
| CRUD | Create, Read, Update, Delete amallari |
| MVP | Minimal ishlaydigan mahsulot |
| CI | Continuous Integration — uzluksiz integratsiya |
| Story point | User story murakkabligini nisbiy baholash birligi |
| Burndown | Sprint qolgan ish hajmining vaqt bo‘yicha grafigi |
| COCOMO | Dasturiy ta’minot hajmi va mehnat sarfini baholash modeli |
| MLOps | Mashina o‘rganish modellarini joriy etish va kuzatish amaliyoti |
