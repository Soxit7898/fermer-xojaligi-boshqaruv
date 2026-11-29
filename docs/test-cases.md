# Test holatlari va natijalari

**Loyiha:** AgroBoshqaruv v1.0  
**Sinov sanasi:** 2026-yil 6–8-noyabr  
**Sinovchi:** Bekzod  
**Muhit:** Chrome 131, Firefox 133, Edge 131, Android Chrome 131; 1440×900 va 390×844.

## 1. Funktsional testlar

| ID | Modul | Qadam | Kutilgan natija | Holat |
|---|---|---|---|---|
| TC-01 | Dashboard | Sahifani ochish | 4 ta KPI, 2 ta grafik, operatsiyalar jadvali ko‘rinadi | O‘tdi |
| TC-02 | Yer | “Yangi dala” → nomi, maydoni 2,5 → saqlash | Jadvalda yangi qator, maydon KPI 57,5 ga | O‘tdi |
| TC-03 | Yer | Maydonni bo‘sh qoldirib saqlash | Forma yuborilmaydi, majburiy maydon belgilanadi | O‘tdi |
| TC-04 | Yer | Dalani tahrirlash | O‘zgarish jadvalda va KPI da aks etadi | O‘tdi |
| TC-05 | Yer | Dalani o‘chirish va tasdiqlash | Qator yo‘qoladi, bog‘liq ekin “—” ko‘rinadi | O‘tdi |
| TC-06 | Ekin | Yangi ekin qo‘shish | Dala tanlanadi, maydon va sana saqlanadi | O‘tdi |
| TC-07 | Hosil | Sotilgan 50, yig‘ilgan 40 kiritish | Xato xabari, forma yopilmaydi | O‘tdi |
| TC-08 | Hosil | 40 t yig‘im, 30 t sotuv, 5 mln narx | Tushum 150,0 mln, ombor 10,0 t | O‘tdi |
| TC-09 | Texnika | Yangi texnika qo‘shish | Karta paydo bo‘ladi, yoqilg‘i foizi ko‘rinadi | O‘tdi |
| TC-10 | Moliya | “Daromad” filtri | Faqat daromad yozuvlari ko‘rinadi | O‘tdi |
| TC-11 | Moliya | 100 mln xarajat qo‘shish | Sof foyda 100 mln kamayadi | O‘tdi |
| TC-12 | Hisobot | CSV yuklash | 5 ustunli, UTF-8 BOM li fayl | O‘tdi |
| TC-13 | Sozlamalar | JSON zaxira → tiklash | Barcha yozuvlar qaytadi | O‘tdi |
| TC-14 | Sozlamalar | Demo reset | 6 dala, 6 ekin, 22 moliya yozuvi | O‘tdi |

## 2. Nofunksional testlar

| ID | Tekshiruv | Natija | Holat |
|---|---|---|---|
| TC-15 | Birinchi render vaqti | 420 ms (lokal) | O‘tdi |
| TC-16 | 390 px mobil ko‘rinish | Menyu, kartalar, modal mos | O‘tdi |
| TC-17 | 1440 px desktop | 4 ustunli KPI, 2 ustunli grafik | O‘tdi |
| TC-18 | Klaviatura bilan modal yopish | `Esc` ishlaydi | O‘tdi |
| TC-19 | Sahifani yangilash | Ma’lumotlar saqlanadi | O‘tdi |
| TC-20 | HTML validatsiyasi | Xato yo‘q | O‘tdi |
| TC-21 | Smoke test | 15 ta ID, 8 ta bo‘lim | O‘tdi |
| TC-22 | GitHub Pages | 200 javob, demo yuklanadi | O‘tdi |

## 3. Nuqsonlar jurnali

| ID | Tavsif | Daraja | Holat |
|---|---|---|---|
| BUG-01 | Hisobot grafigi ba’zan 300 px da qoladi | O‘rta | Tuzatildi |
| BUG-02 | Mobil menyu backdrop bosilganda yopilmaydi | Kichik | Tuzatildi |
| BUG-03 | CSV faylda o‘zbekcha harflar buziladi | O‘rta | Tuzatildi (BOM) |
| BUG-04 | “Ta’mirda” filtri yo‘q | Kichik | Backlog |

## 4. Xulosa

22 ta test holatidan 22 tasi o‘tdi. Uchta nuqson tuzatildi, bittasi past prioritet sifatida backlogga qo‘shildi. Reliz uchun kritik nuqson qolmadi.
