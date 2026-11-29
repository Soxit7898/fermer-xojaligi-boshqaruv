# 🌱 AgroBoshqaruv — Fermer xo‘jaligini boshqarish tizimi

[![CI](https://github.com/Soxit7898/fermer-xojaligi-boshqaruv/actions/workflows/ci.yml/badge.svg)](https://github.com/Soxit7898/fermer-xojaligi-boshqaruv/actions/workflows/ci.yml)
[![Demo](https://img.shields.io/badge/demo-onlayn-16a34a)](https://soxit7898.github.io/fermer-xojaligi-boshqaruv/)
[![Litsenziya](https://img.shields.io/badge/litsenziya-MIT-3b82f6)](LICENSE)

Fermer xo‘jaligining yer maydonlari, ekinlari, hosili, texnikasi hamda daromad va xarajatlarini yagona panelda yuritish uchun mo‘ljallangan yakka sahifali web ilova. Ilova HTML, CSS va sof JavaScript asosida yaratilgan bo‘lib, tashqi kutubxonalarsiz ham to‘liq ishlaydi.

**Onlayn demo:** [soxit7898.github.io/fermer-xojaligi-boshqaruv](https://soxit7898.github.io/fermer-xojaligi-boshqaruv/)

![Boshqaruv paneli](assets/dashboard.png)

## Asosiy imkoniyatlar

- **Boshqaruv paneli** — yer maydoni, ekin maydoni, yalpi hosil va sof foyda bo‘yicha jamlangan ko‘rsatkichlar, oylik daromad-xarajat grafigi, yer taqsimoti diagrammasi.
- **Yer maydonlari** — dalalar maydoni, tuproq turi, sug‘orish usuli, joriy ekin va holatini yuritish.
- **Ekinlar** — ekilgan sana, maydon, kutilayotgan hosil va mavsum holatini kuzatish.
- **Hosil hisobi** — yig‘ilgan va sotilgan mahsulot, narx, tushum, sifat hamda ombor qoldig‘i.
- **Texnika parki** — traktor, kombayn va agregatlar holati, yoqilg‘i zaxirasi, keyingi texnik xizmat sanasi.
- **Moliya** — daromad va xarajatlarni kategoriyalar bo‘yicha qayd etish, filtr va foyda tahlili.
- **Hisobotlar** — ekinlar bo‘yicha tushum, xarajatlar tarkibi, oylik moliyaviy jadval, CSV eksport va chop etish.
- **Sozlamalar** — JSON zaxira yaratish, zaxiradan tiklash, demo ma’lumotlarni qayta yuklash.

## Texnologiyalar

| Qatlam | Texnologiya |
|---|---|
| Belgilash | HTML5 |
| Uslublar | CSS3 (Grid, Flexbox, media queries) |
| Mantiq | JavaScript (ES6+) |
| Grafiklar | Canvas API |
| Ma’lumot saqlash | localStorage |
| CI | GitHub Actions + html-validate |
| Joylashtirish | GitHub Pages |

## Loyiha tuzilmasi

```text
.
├── index.html                  # Yakka sahifali ilova
├── assets/                     # Skrinshotlar va diagrammalar
├── docs/                       # Texnik topshiriq va loyiha hujjatlari
├── hujjatlar/                  # 7 ta laboratoriya ishi (DOCX)
├── scripts/smoke-test.js       # CI uchun yengil tekshiruv
├── .github/workflows/ci.yml    # GitHub Actions pipeline
├── LICENSE
└── README.md
```

## Mahalliy ishga tushirish

Ilovani ishga tushirish uchun `index.html` faylini brauzerda ochish kifoya:

```bash
git clone https://github.com/Soxit7898/fermer-xojaligi-boshqaruv.git
cd fermer-xojaligi-boshqaruv
python3 -m http.server 8080
# Brauzerda http://localhost:8080 manzilini oching
```

Faylni to‘g‘ridan-to‘g‘ri (`file://`) ochish ham mumkin. Barcha ma’lumotlar brauzerning `localStorage` xotirasida saqlanadi; server yoki ma’lumotlar bazasi talab qilinmaydi.

## Ma’lumotlar modeli

Ilova quyidagi beshta asosiy to‘plam bilan ishlaydi:

- `fields` — yer maydonlari;
- `crops` — ekinlar;
- `harvests` — hosil va sotuv yozuvlari;
- `machinery` — texnika parki;
- `finance` — daromad va xarajatlar.

Demo ma’lumotlarni **Sozlamalar → Demo ma’lumotlarni tiklash** tugmasi orqali qayta yuklash mumkin. Zaxira fayli JSON formatida yuklab olinadi va qayta tiklanadi.

## Hujjatlar

- [Texnik topshiriq](docs/texnik-topshiriq.md)
- [User stories va baholash](docs/user-stories.md)
- [Risklar registri](docs/risk-register.md)
- [Gantt diagrammasi](docs/gantt.md)
- [Sprint retrospektivasi](docs/sprint-retro.md)
- [Code review amaliyoti](docs/code-review.md)
- [Test holatlari](docs/test-cases.md)
- [COCOMO bahosi](docs/cocomo.md)
- [MLOps rejasi](docs/mlops.md)

Laboratoriya ishlarining Word variantlari `hujjatlar/` papkasida joylashgan.

## Muallif

**Yusupov Soxit Umorjon o‘g‘li**  
Abu Rayhon Beruniy nomidagi Urganch davlat universiteti  
Kompyuter injiniring fakulteti, KIDT yo‘nalishi, masofaviy 236-guruh

## Litsenziya

Loyiha [MIT](LICENSE) litsenziyasi ostida tarqatiladi.
