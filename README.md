# Roadiva — Indian Traffic Rules & Legal Awareness

**Domain:** Legal Awareness  
**Topic:** Indian Traffic Rules  
**Platform:** Responsive Web App + Offline Android APK (React + Vite + TypeScript + Tailwind CSS + Capacitor)

Roadiva simplifies Indian traffic law—turning the **Motor Vehicles Act, 1988**, the **Motor Vehicles (Amendment) Act, 2019**, the **Motor Vehicles (Driving) Regulations, 2017**, and **CMVR Rule 139** into clear explanations, practical examples, illustrated road signs, and interactive quizzes.

## Features
- **Home & Global Search** — Welcome hero, live search across rules, signs, fines, documents, provisions, and FAQs.
- **Secure Local Auth & Profile** — Login, register, forgot/reset password using salted SHA-256 hashing (`Web Crypto API`), editable profile, quiz history, saved bookmarks, JSON export, and reset controls.
- **User Dashboard** — Progress tracking, recently viewed topics, quiz scores, featured traffic signs, and road safety tips.
- **Learning Modules:**
  - Basic Indian Traffic Rules (road/lane discipline, speed limits, pedestrian safety, signals)
  - Interactive Red / Yellow / Green Traffic Signal Simulator
  - 26 IRC:67 SVG Traffic Signs (Regulatory, Warning, Informatory)
  - Road Safety Awareness (helmets, seat belts, child restraints, defensive driving)
  - Indian Driving Licence Guide (age limits, LL validity, renewal & Form 1A)
  - Vehicle Documents & CMVR Rule 139 (DigiLocker / mParivahan checklist)
  - Speed Limits (MoRTH S.O. 1522(E) table + interactive checker), Overtaking, Parking & Safe Distance
  - Violations & Penalties (MV Amendment Act 2019, searchable & filterable)
  - Road Accident Awareness, Good Samaritan Protection (Sec. 134A) & Emergency Helplines (`112`, `108`, `1033`, `1073`, `100`, `101`)
  - Simplified Motor Vehicles Act, 1988 with official government portal links
- **Quizzes & Results:** Traffic Rules MCQ (10 Qs), Visual Traffic Signs Identification Quiz (10 Qs), and Beginner / Intermediate / Advanced tests with score gauge, full answer review, explanations, and Retake option.
- **Quick Legal Reference & 18 Verified FAQs**
- **Android APK:** Pre-built debug APK included as [`Roadiva.apk`](./Roadiva.apk) and served locally via [`public/downloads/roadiva.apk`](./public/downloads/roadiva.apk).

## Demo Account
- **Email:** `demo@roadiva.in`
- **Password:** `Roadiva@123`

## Run Locally

```bash
npm install
npm run build
node serve-localhost.mjs
```

- Web App: `http://localhost:4173/`
- APK Download: `http://localhost:4173/downloads/roadiva.apk`

For development mode with hot reload:
```bash
npm run dev
```

## Rebuild Android APK

Requires JDK 17 and Android SDK 34 (`android/local.properties` pointing to your SDK):

```bash
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
```
The compiled APK outputs to `android/app/build/outputs/apk/debug/app-debug.apk`.

## Official Legal Sources Referenced
- [Parivahan Sewa (MoRTH)](https://parivahan.gov.in/)
- [Sarathi DL Portal](https://sarathi.parivahan.gov.in/)
- [e-Challan Parivahan](https://echallan.parivahan.gov.in/)
- [India Code — Motor Vehicles Act, 1988](https://www.indiacode.nic.in/handle/123456789/1798)
- [DigiLocker (MeitY)](https://www.digilocker.gov.in/)

> *Disclaimer:* Central statutory fines reflect the Motor Vehicles (Amendment) Act, 2019. Individual State Governments may notify adjusted compounding amounts under Section 200.
