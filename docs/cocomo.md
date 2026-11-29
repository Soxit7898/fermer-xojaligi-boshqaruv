# COCOMO bo‘yicha loyiha hajmini baholash

**Model:** Basic COCOMO, organic rejim  
**Sana:** 2026-yil 20-noyabr  
**Baholovchi:** Yusupov Soxit

## 1. Kod hajmi

| Komponent | Satrlar | KLOC |
|---|---:|---:|
| HTML belgilash | 620 | 0,62 |
| CSS uslublar | 440 | 0,44 |
| JavaScript mantiq | 1 400 | 1,40 |
| CI va test skriptlari | 180 | 0,18 |
| **Jami** | **2 640** | **2,64** |

Hajm `index.html`, `scripts/smoke-test.js` va CI konfiguratsiyasi asosida o‘lchandi. Bo‘sh satrlar va izohlar hisobga olinmagan.

## 2. Basic COCOMO formulalari

Organic rejim uchun:

```text
E = 2.4 × (KLOC)^1.05
D = 2.5 × E^0.38
P = E / D
```

Bu yerda:

- `E` — mehnat sarfi, odam-oy;
- `D` — loyiha davomiyligi, oy;
- `P` — zarur xodimlar soni.

## 3. Hisoblash

```text
KLOC = 2.64
E = 2.4 × 2.64^1.05 = 6.65 odam-oy
D = 2.5 × 6.65^0.38 = 5.14 oy
P = 6.65 / 5.14 = 1.29 kishi
```

## 4. Natijalar

| Ko‘rsatkich | Qiymat |
|---|---:|
| Mehnat sarfi | 6,65 odam-oy |
| Davomiylik | 5,14 oy |
| O‘rtacha jamoa | 1,29 kishi |
| Bir odam-oy narxi (shartli) | 4,5 mln so‘m |
| Umumiy mehnat qiymati | 29,9 mln so‘m |

## 5. Talqin

COCOMO bo‘yicha loyiha uchun 6,65 odam-oy mehnat talab qilinadi. O‘quv loyihasida jamoa to‘liq kun ishlamaydi: 3 nafar ishtirokchi 10 hafta davomida qisman band bo‘ldi. 10 hafta ≈ 2,3 oy, ya’ni 3 × 2,3 = 6,9 odam-oy. Bu COCOMO bahosiga juda yaqin.

5,14 oylik nazariy davomiylik to‘liq bandlikka mo‘ljallangan. Amalda loyiha 10 haftada yakunlandi, chunki:

- tayyor HTML/CSS/JS patternlaridan foydalanildi;
- tashqi kutubxonalar va murakkab backend yo‘q;
- talablar oldindan aniq belgilandi;
- bitta sahifali arxitektura tanlandi.

## 6. Sezgirlik tahlili

| KLOC | E (odam-oy) | D (oy) | P (kishi) |
|---:|---:|---:|---:|
| 2,0 | 4,95 | 4,59 | 1,08 |
| 2,64 | 6,65 | 5,14 | 1,29 |
| 3,2 | 8,16 | 5,55 | 1,47 |
| 4,0 | 10,33 | 6,06 | 1,70 |

Kod hajmi 20 foizga oshsa, mehnat sarfi taxminan 22 foizga oshadi. Shu sababli yangi funksiyalarni sprint boshida baholash va hajmni nazorat qilish muhim.

## 7. Xulosa

COCOMO modeli loyiha hajmini realistik baholaydi. 2,64 KLOC uchun 6,65 odam-oy va 5,14 oy natija olindi. O‘quv sharoitidagi qisman bandlik hisobga olinsa, bu ko‘rsatkichlar amaliy jadvalga mos keladi. Keyingi versiyada funksiyalar soni oshsa, COCOMO bahosi qayta hisoblanadi.
