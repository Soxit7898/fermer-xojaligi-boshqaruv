# Gantt diagrammasi va ish taqsimoti

**Loyiha:** AgroBoshqaruv  
**Reja davri:** 2026-yil 14-sentabr — 22-noyabr (10 hafta)  
**Ish vaqti:** haftasiga 5 kun, kuniga 4–6 soat (o‘quv yuklamasi bilan parallel)

## 1. WBS

| Kod | Ish paketi | Davomiylik | Boshlanish | Tugash | Mas’ul |
|---|---|---|---|---|---|
| 1.1 | Talablarni yig‘ish va tahlil | 3 kun | 14.09 | 16.09 | Soxit |
| 1.2 | Texnik topshiriqni yozish | 5 kun | 15.09 | 21.09 | Soxit |
| 1.3 | GitHub repozitoriysini sozlash | 1 kun | 17.09 | 17.09 | Soxit |
| 2.1 | Wireframe va dizayn tizimi | 4 kun | 22.09 | 25.09 | Aziza |
| 2.2 | Ma’lumotlar modelini tasdiqlash | 2 kun | 26.09 | 27.09 | Soxit |
| 3.1 | Sprint 1: yer, ekin, hosil, moliya | 10 kun | 28.09 | 11.10 | Jamoa |
| 3.2 | Sprint 1 review va demo | 1 kun | 11.10 | 11.10 | Soxit |
| 4.1 | Code review va CI pipeline | 4 kun | 12.10 | 15.10 | Soxit |
| 4.2 | Sprint 2: texnika, hisobot, sozlamalar | 10 kun | 19.10 | 01.11 | Jamoa |
| 4.3 | Sprint 2 review | 1 kun | 01.11 | 01.11 | Soxit |
| 5.1 | Funktsional va mobil testlar | 4 kun | 02.11 | 05.11 | Bekzod |
| 5.2 | Nuqsonlarni tuzatish | 3 kun | 06.11 | 08.11 | Aziza |
| 6.1 | README va foydalanuvchi yo‘riqnomasi | 3 kun | 09.11 | 11.11 | Soxit |
| 6.2 | 7 ta laboratoriya hujjati | 8 kun | 09.11 | 18.11 | Soxit |
| 6.3 | Yakuniy tekshiruv va himoya | 2 kun | 21.11 | 22.11 | Jamoa |

## 2. Mermaid Gantt

```mermaid
gantt
    title AgroBoshqaruv loyihasi — 2026-yil kuz
    dateFormat  YYYY-MM-DD
    axisFormat  %d.%m
    excludes    weekends

    section Tahlil
    Talablarni yig‘ish           :a1, 2026-09-14, 3d
    Texnik topshiriq             :a2, 2026-09-15, 7d
    Repozitoriyni sozlash        :a3, 2026-09-17, 1d

    section Loyihalash
    Wireframe va dizayn          :b1, 2026-09-22, 4d
    Ma’lumotlar modeli           :b2, 2026-09-26, 2d

    section Sprint 1
    Yer va ekinlar               :c1, 2026-09-28, 5d
    Hosil va moliya              :c2, 2026-10-03, 7d
    Sprint 1 review              :c3, 2026-10-11, 1d

    section Sifat
    Code review va CI            :d1, 2026-10-12, 4d

    section Sprint 2
    Texnika va hisobot           :e1, 2026-10-19, 6d
    Sozlamalar va mobil          :e2, 2026-10-24, 7d
    Sprint 2 review              :e3, 2026-11-01, 1d

    section Sinov
    Funktsional testlar          :f1, 2026-11-02, 4d
    Nuqsonlarni tuzatish         :f2, 2026-11-06, 3d

    section Hujjat va himoya
    README                       :g1, 2026-11-09, 3d
    Laboratoriya hujjatlari      :g2, 2026-11-09, 8d
    Yakuniy tekshiruv            :g3, 2026-11-21, 2d
```

## 3. Kritik yo‘l

Kritik yo‘l quyidagicha aniqlangan:

`Talablar → TT → ma’lumotlar modeli → Sprint 1 → Sprint 2 → sinov → hujjat → himoya`

Bu zanjirdagi har bir kechikish yakuniy muddatni bir xil miqdorda suradi. Shuning uchun:

- TT 21-sentabrgacha tasdiqlanishi shart;
- ma’lumotlar modeli o‘zgarsa, Sprint 1 boshlanishi kechiktirilmaydi, faqat migratsiya rejasi qo‘shiladi;
- sinov uchun 4 kun ajratilgan, bufer 1 hafta;
- hujjatlar sinov bilan parallel yoziladi.

## 4. Resurs yuklamasi

| Resurs | Asosiy rol | Yuklama |
|---|---|---|
| Soxit | Loyiha egasi, frontend, hujjat | 55% |
| Aziza | UI/UX, frontend, mobil moslashuv | 30% |
| Bekzod | Test, CI, hujjat tekshiruvi | 15% |

## 5. Bosqichlar bo‘yicha nazorat nuqtalari

| Sana | Nazorat nuqtasi | Mezon |
|---|---|---|
| 21.09 | TT tasdiqlandi | Barcha FR va NFR lar yozilgan |
| 27.09 | Dizayn tayyor | 8 sahifa wireframe, rang palitrasi |
| 11.10 | Sprint 1 yopildi | 22 SP, asosiy CRUD ishlaydi |
| 01.11 | Sprint 2 yopildi | 20 SP, hisobot va sozlamalar tayyor |
| 08.11 | Sinov yakunlandi | Kritik nuqson yo‘q |
| 22.11 | Himoyaga tayyor | Demo, hujjat, CI yashil |
