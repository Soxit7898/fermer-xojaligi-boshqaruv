# MLOps rejasi

**Loyiha:** AgroBoshqaruv  
**Modul nomi:** Hosildorlikni prognozlash va sug‘orish tavsiyasi  
**Reja versiyasi:** 1.0  
**Sana:** 2026-yil 20-noyabr

## 1. Maqsad

Kelgusi mavsumda har bir dala bo‘yicha hosildorlikni (tonna/gektar) prognozlash va sug‘orish hajmi bo‘yicha tavsiya berish. Model fermerga qaror qabul qilishda yordam beradi, lekin agronom xulosasini almashtirmaydi.

## 2. Ma’lumot manbalari

| Manba | Ma’lumot | Davriylik |
|---|---|---|
| AgroBoshqaruv | Dala maydoni, ekin turi, ekilgan sana, o‘g‘it, hosil | Mavsumiy |
| Ob-havo API | Harorat, yog‘ingarchilik, namlik | Kunlik |
| Sug‘orish jurnali | Suv hajmi, sug‘orish sanasi | Haftalik |
| Tuproq tahlili | pH, humus, azot, fosfor, kaliy | Yillik |
| Bozor narxi | Mahsulot narxi | Haftalik |

## 3. Ma’lumotlar oqimi

```mermaid
flowchart LR
    A[AgroBoshqaruv JSON] --> B[Tozalash va validatsiya]
    C[Ob-havo API] --> B
    D[Tuproq tahlili] --> B
    B --> E[Xususiyatlar ombori]
    E --> F[Model o‘qitish]
    F --> G[Model reyestri]
    G --> H[FastAPI xizmati]
    H --> I[Web ilova]
    H --> J[Monitoring]
    J --> K[Qayta o‘qitish]
    K --> F
```

## 4. Model

- **Vazifa:** regressiya — hosildorlikni prognozlash.
- **Boshlang‘ich model:** Gradient Boosting (scikit-learn).
- **Xususiyatlar:** ekin turi, dala maydoni, ekilgan kun, o‘g‘it miqdori, sug‘orish soni, o‘rtacha harorat, yog‘ingarchilik, tuproq pH, humus.
- **Maqsad o‘zgaruvchisi:** hosil, tonna/gektar.
- **Bo‘linish:** 70% train, 15% validation, 15% test, vaqt bo‘yicha.
- **Metrikalar:** MAE, RMSE, R². Boshlang‘ich maqsad: MAE ≤ 0,35 t/ga, R² ≥ 0,70.

## 5. MLOps bosqichlari

| Bosqich | Vosita | Natija |
|---|---|---|
| Versiya nazorati | Git, DVC | Ma’lumot va model versiyalari |
| Eksperimentlar | MLflow | Parametrlar, metrikalar, artefaktlar |
| Pipeline | GitHub Actions | Har commitda test va o‘qitish |
| Konteyner | Docker | Reproduktiv muhit |
| Xizmat | FastAPI + Uvicorn | `/predict` endpoint |
| Monitoring | Prometheus + Grafana | So‘rovlar, kechikish, drift |
| Reyestr | MLflow Model Registry | `staging`, `production` |
| Qayta o‘qitish | Cron + GitHub Actions | Har mavsum va drift aniqlanganda |

## 6. CI/CD pipeline

```yaml
name: ml-pipeline
on:
  push:
    paths: ["ml/**"]
  schedule:
    - cron: "0 3 1 * *"
jobs:
  train:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r ml/requirements.txt
      - run: python ml/validate_data.py
      - run: python ml/train.py --register
      - run: python ml/evaluate.py --threshold 0.70
```

## 7. Monitoring va drift

- **Data drift:** Kirish xususiyatlarining taqsimoti o‘quv to‘plamidan farq qilsa, alert.
- **Concept drift:** Prognoz xatosi 2 hafta ketma-ket oshsa, qayta o‘qitish.
- **Business monitoring:** Tavsiya qabul qilish darajasi, sug‘orish tejamkorligi.
- **Loglar:** Har bir prognoz uchun dala ID, model versiyasi, vaqt va natija.

## 8. Xavfsizlik va etika

- Shaxsiy ma’lumotlar yig‘ilmaydi.
- Model faqat agregatlangan dala ma’lumotlari bilan ishlaydi.
- Prognoz izohlanadi (feature importance), fermer qarori majburiy emas.
- Model xatosi agronom tomonidan tekshiriladi.
- API kirish tokeni va rate limit qo‘llanadi.

## 9. Yo‘l xaritasi

| Bosqich | Muddat | Natija |
|---|---|---|
| Ma’lumot yig‘ish | 2027-yil yanvar–fevral | 3 mavsumlik dataset |
| MVP model | 2027-yil mart | Gradient Boosting, MAE bahosi |
| API prototip | 2027-yil aprel | `/predict` endpoint |
| Pilot | 2027-yil may–iyun | 5 ta dalada sinov |
| Kengaytirish | 2027-yil kuz | Barcha dalalar, monitoring |

## 10. Xulosa

MLOps rejasi modelni faqat laboratoriyada emas, balki muntazam yangilanadigan va kuzatiladigan xizmat sifatida joriy etishni nazarda tutadi. Birinchi bosqichda ma’lumot sifati va oddiy model yetarli; murakkab neyron tarmoqlar keyingi bosqichga qoldiriladi.
