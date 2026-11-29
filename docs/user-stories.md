# User stories va baholash

**Loyiha:** AgroBoshqaruv  
**Sprint davomiyligi:** 2 hafta  
**Baholash usuli:** Planning Poker, Fibonacci shkalasi (1, 2, 3, 5, 8, 13)  
**Ishtirokchilar:** Soxit (loyiha egasi), Aziza (frontend), Bekzod (test)

---

## 1. Rollar

| Rol | Kod | Maqsadi |
|---|---|---|
| Fermer / xo‘jalik rahbari | FRM | Xo‘jalikning yig‘ma holatini ko‘rish va qaror qabul qilish |
| Agronom | AGR | Yer va ekin ma’lumotlarini yuritish |
| Ombor mudiri | OMB | Hosil, sotuv va qoldiqni hisobga olish |
| Mexanik | MEX | Texnika holati va xizmat muddatlarini nazorat qilish |
| Buxgalter | BUX | Daromad, xarajat va foydani hisoblash |

---

## 2. Product backlog

| ID | User story | Prioritet | SP | Sprint |
|---|---|---|---|---|
| US-01 | FRM sifatida yangi dala qo‘shish, tahrirlash va o‘chirishni xohlayman, shunda yer hisobim dolzarb bo‘ladi | Yuqori | 3 | Sprint 1 |
| US-02 | AGR sifatida dalalarni nomi va ekin bo‘yicha qidirishni xohlayman, shunda kerakli maydonni tez topaman | Yuqori | 2 | Sprint 1 |
| US-03 | AGR sifatida ekin ekish rejasini yuritishni xohlayman, shunda maydon va kutilayotgan hosilni bilaman | Yuqori | 3 | Sprint 1 |
| US-04 | AGR sifatida ekin holatini (o‘sishda, parvarishda, yakunlangan) kuzatishni xohlayman | O‘rta | 2 | Sprint 2 |
| US-05 | OMB sifatida hosil yig‘imini qayd etishni xohlayman, shunda yig‘ilgan mahsulot tarixi saqlanadi | Yuqori | 3 | Sprint 1 |
| US-06 | BUX sifatida sotilgan miqdor va narx asosida tushumni hisoblashni xohlayman | Yuqori | 3 | Sprint 2 |
| US-07 | OMB sifatida ombor qoldig‘ini ko‘rishni xohlayman, shunda sotilmagan mahsulotni nazorat qilaman | O‘rta | 2 | Sprint 2 |
| US-08 | MEX sifatida texnika parkini ro‘yxatga olishni xohlayman, shunda har bir birlik hisobda bo‘ladi | Yuqori | 3 | Sprint 1 |
| US-09 | MEX sifatida texnika holati va yoqilg‘i zaxirasini kuzatishni xohlayman | O‘rta | 2 | Sprint 2 |
| US-10 | MEX sifatida texnik xizmat muddati yaqinlashganda eslatma olishni xohlayman | Past | 5 | Backlog |
| US-11 | BUX sifatida daromad va xarajatlarni kategoriyalar bo‘yicha qayd etishni xohlayman | Yuqori | 5 | Sprint 1 |
| US-12 | FRM sifatida moliyaviy KPI va foyda dinamikasini ko‘rishni xohlayman | Yuqori | 3 | Sprint 1 |
| US-13 | BUX sifatida oylik hisobot va CSV eksportni olishni xohlayman | O‘rta | 3 | Sprint 2 |
| US-14 | FRM sifatida ma’lumotlarni JSON faylga zaxiralash va tiklashni xohlayman | O‘rta | 3 | Sprint 2 |
| US-15 | FRM sifatida ilovadan telefonda ham qulay foydalanishni xohlayman | O‘rta | 3 | Sprint 2 |
| US-16 | FRM sifatida demo ma’lumotlar va tushunarli bo‘sh holatlarni ko‘rishni xohlayman | Past | 2 | Sprint 2 |

**Jami:** 47 SP. Sprint 1: 22 SP, Sprint 2: 20 SP, Backlog: 5 SP.

---

## 3. Qabul qilish mezonlari

### US-01 — Dala qo‘shish va tahrirlash

**Berilgan:** foydalanuvchi “Yer maydonlari” bo‘limida.  
**Qachonki:** “Yangi dala” tugmasi bosilsa, modal forma ochiladi.  
**Unda:**

- dala nomi va maydoni majburiy;
- maydon 0 dan katta son bo‘lishi kerak;
- tuproq va sug‘orish turi ro‘yxatdan tanlanadi;
- saqlangandan so‘ng jadval va KPI yangilanadi;
- ma’lumot sahifa yangilanganda saqlanib qoladi.

**Inkor holat:** maydon bo‘sh yoki 0 bo‘lsa, forma yuborilmaydi va foydalanuvchiga xabar beriladi.

### US-05 — Hosil yig‘imini qayd etish

**Berilgan:** kamida bitta ekin mavjud.  
**Qachonki:** foydalanuvchi hosil formasini to‘ldirsa.  
**Unda:**

- ekin ro‘yxatdan tanlanadi;
- yig‘ilgan miqdor va sotilgan miqdor son sifatida kiritiladi;
- sotilgan miqdor yig‘ilgan miqdordan katta bo‘lmaydi;
- tushum avtomatik hisoblanadi;
- yangi yozuv jadvalda birinchi o‘rinlarda ko‘rinadi.

### US-11 — Daromad va xarajat yozuvlari

**Berilgan:** foydalanuvchi “Moliya” bo‘limida.  
**Qachonki:** yangi yozuv qo‘shilsa.  
**Unda:**

- turi (daromad/xarajat), kategoriya, sana va summa kiritiladi;
- summa musbat son bo‘ladi;
- yozuv turi bo‘yicha filtr ishlaydi;
- daromad yashil, xarajat sariq rangda ajratiladi;
- umumiy daromad, xarajat va sof foyda qayta hisoblanadi.

### US-13 — Oylik hisobot va CSV

**Berilgan:** moliyaviy yozuvlar mavjud.  
**Qachonki:** “CSV yuklash” tugmasi bosilsa.  
**Unda:**

- fayl `agroboshqaruv-moliya-YYYY-MM-DD.csv` nomi bilan yuklanadi;
- ustunlar: sana, turi, kategoriya, izoh, summa;
- Excelda o‘zbekcha harflar to‘g‘ri ko‘rinadi (UTF-8 BOM);
- hisobot jadvalida 12 oy va jami qator mavjud.

### US-15 — Mobil moslashuv

**Berilgan:** ekran kengligi 360 px.  
**Qachonki:** foydalanuvchi sahifani ochsa.  
**Unda:**

- yon menyu yashirin bo‘lib, gamburger tugmasi orqali ochiladi;
- KPI kartalari bir ustunda joylashadi;
- jadvallar gorizontal skroll qiladi;
- modal oyna ekranga sig‘adi;
- tugmalar barmoq bilan bosish uchun yetarli kattalikda.

---

## 4. Planning Poker natijalari

Har bir story uchun uch ishtirokchi bir vaqtda baho berdi. Baholar orasidagi farq 2 dan oshsa, talab muhokama qilinib, qayta ovoz berildi.

| Story | 1-ovoz | 2-ovoz | 3-ovoz | Muhokama | Yakuniy |
|---|---|---|---|---|---|
| US-01 | 3 | 3 | 5 | Maydon validatsiyasi qo‘shildi | 3 |
| US-02 | 2 | 2 | 3 | Qidiruv oddiy filtr | 2 |
| US-03 | 3 | 5 | 3 | Dala bilan bog‘lash | 3 |
| US-04 | 2 | 3 | 2 | Holat badge | 2 |
| US-05 | 3 | 3 | 5 | Tushum hisobi | 3 |
| US-06 | 3 | 5 | 3 | Sotuv alohida | 3 |
| US-07 | 2 | 2 | 3 | Qoldiq oddiy ayirma | 2 |
| US-08 | 3 | 3 | 3 | Kartochka ko‘rinishi | 3 |
| US-09 | 2 | 3 | 2 | Foiz ko‘rsatkichi | 2 |
| US-10 | 5 | 3 | 5 | Eslatma keyingi versiyada | 5 |
| US-11 | 5 | 8 | 5 | Filtr va kategoriya | 5 |
| US-12 | 3 | 3 | 5 | Grafik kutubxonasi yo‘q | 3 |
| US-13 | 3 | 3 | 3 | CSV oddiy | 3 |
| US-14 | 3 | 5 | 3 | Import validatsiyasi | 3 |
| US-15 | 3 | 3 | 5 | Media query | 3 |
| US-16 | 2 | 2 | 2 | Demo seed | 2 |

### Baholash qoidalari

1. Har bir ishtirokchi bahoni bir vaqtda ochadi.
2. Eng past va eng yuqori baho egalari o‘z fikrini asoslaydi.
3. 2 dan katta farq bo‘lsa, talab qayta muhokama qilinadi.
4. Qayta ovoz berilgach, yakuniy baho qabul qilinadi.
5. 8 va 13 ballik storylar sprintga olinmaydi, avval bo‘linadi.

---

## 5. Definition of Ready

Story sprintga olinishi uchun:

- aniq foydalanuvchi roli va maqsadi yozilgan;
- qabul qilish mezonlari mavjud;
- dizayn yoki wireframe tayyor;
- texnik bog‘liqliklar aniqlangan;
- baho qo‘yilgan va 8 balldan kichik.

## 6. Definition of Done

Story bajarilgan hisoblanadi, agar:

- kod yozilgan va `main` branchga qo‘shilgan;
- HTML validatsiyasi va smoke test o‘tgan;
- funksiya demo ma’lumotlarda tekshirilgan;
- mobil ko‘rinish buzilmagan;
- kerakli hujjat yoki README yangilangan;
- product owner tomonidan qabul qilingan.
