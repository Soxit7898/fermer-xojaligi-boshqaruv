# Sprint retrospektivasi va burndown

**Sprint:** 1  
**Davr:** 28-sentabr — 11-oktabr 2026  
**Sprint maqsadi:** yer, ekin, hosil va moliya bo‘limlarining ishlaydigan MVP sini yaratish.  
**Jamoa:** Soxit (egasi), Aziza (frontend), Bekzod (test).

## 1. Sprint natijalari

| Ko‘rsatkich | Reja | Amalda |
|---|---|---|
| Story point | 22 | 22 |
| Bajarilgan story | 7 | 7 |
| Nuqsonlar | — | 3 ta (2 tuzatildi, 1 kosmetik) |
| CI holati | Yashil | Yashil |
| Demo | 11-oktabr | 11-oktabr |

### Bajarilgan storylar

- US-01 — Dala qo‘shish va tahrirlash (3 SP)
- US-02 — Dalalar ro‘yxati va qidiruv (2 SP)
- US-03 — Ekin ekish rejasi (3 SP)
- US-05 — Hosil yig‘imini qayd etish (3 SP)
- US-08 — Texnika parkini ro‘yxatga olish (3 SP)
- US-11 — Daromad va xarajat yozuvlari (5 SP)
- US-12 — Moliyaviy KPI paneli (3 SP)

## 2. Burndown ma’lumotlari

| Kun | Sana | Qolgan SP (ideal) | Qolgan SP (amalda) |
|---|---|---|---|
| 0 | 28.09 | 22 | 22 |
| 1 | 29.09 | 19,8 | 22 |
| 2 | 30.09 | 17,6 | 20 |
| 3 | 01.10 | 15,4 | 18 |
| 4 | 02.10 | 13,2 | 16 |
| 5 | 03.10 | 11,0 | 14 |
| 6 | 06.10 | 8,8 | 11 |
| 7 | 07.10 | 6,6 | 9 |
| 8 | 08.10 | 4,4 | 6 |
| 9 | 09.10 | 2,2 | 3 |
| 10 | 10.10 | 0 | 1 |
| 11 | 11.10 | 0 | 0 |

![Sprint 1 burndown](../assets/burndown.png)

Sprint o‘rtasida (3–6-oktabr) grafik ideal chiziqdan yuqori ketdi: hosil va moliya formasi uchun validatsiya kutilganidan ko‘proq vaqt oldi. Hafta oxirida ikkita story parallel bajarilib, farq yopildi.

## 3. Nima yaxshi bo‘ldi

- Har kuni 10 daqiqalik stand-up o‘tkazildi, bloklovchilar tez aniqlandi.
- Moliyaviy hisob-kitoblar uchun oldindan test misollari yozilgani xatolarni kamaytirdi.
- GitHub Issues va label tizimi ishni ko‘rinadigan qildi.
- Demo ma’lumotlar bir marta yaratilib, barcha testlarda ishlatildi.

## 4. Nima yaxshi bo‘lmadi

- Forma validatsiyasi talablari sprint o‘rtasida aniqlashtirildi.
- Mobil ko‘rinish faqat oxirgi ikki kunda tekshirildi.
- Ba’zi commit xabarlari juda umumiy bo‘ldi (“update”, “fix”).
- CI pipeline sprint oxiriga yaqin qo‘shildi.

## 5. Xulosa va harakatlar

| Harakat | Mas’ul | Muddat |
|---|---|---|
| Har bir formaga qabul mezonlarini oldindan yozish | Soxit | Sprint 2 boshi |
| Mobil ko‘rinishni har hafta tekshirish | Aziza | Doimiy |
| Commit xabarlari uchun konvensiya qo‘llash | Jamoa | Darhol |
| CI ni har bir PR da majburiy qilish | Soxit | 15.10 |
| Kod review uchun 24 soatlik SLA | Jamoa | Sprint 2 |

## 6. Sprint 2 rejasi

**Maqsad:** texnika, hisobot, zaxira va mobil tajribani yakunlash.

| Story | SP |
|---|---|
| US-04 — Ekin holatini kuzatish | 2 |
| US-06 — Sotuv va tushumni hisoblash | 3 |
| US-07 — Ombor qoldig‘i | 2 |
| US-09 — Texnika monitoringi | 2 |
| US-13 — Oylik hisobot va CSV | 3 |
| US-14 — JSON zaxira | 3 |
| US-15 — Mobil moslashuv | 3 |
| US-16 — Demo va bo‘sh holatlar | 2 |
| **Jami** | **20** |

## 7. Jamoa kayfiyati

Sprint oxirida qisqa so‘rovnoma o‘tkazildi (1–5 shkala):

| Mezon | Baho |
|---|---|
| Vazifalar aniqligi | 4,3 |
| Jamoa bilan aloqa | 4,6 |
| Texnik qiyinchilik | 3,8 |
| Vaqt yetarliligi | 3,5 |
| Umumiy qoniqish | 4,2 |

Asosiy xulosa: texnik ish yaxshi rejalashtirilgan, ammo talablarni oldindan batafsil yozish va mobil testlarni kechiktirmaslik kerak.
