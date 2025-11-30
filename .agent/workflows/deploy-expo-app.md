---
description: How to build and deploy your Expo app using EAS
---

# การ Deploy (Build) แอพมือถือด้วย Expo (EAS)

การ "Deploy" ในโลก Mobile App จะต่างจาก Web App ครับ
- **Web App:** อัพโหลดไฟล์ขึ้น Server -> จบ
- **Mobile App:** ต้อง "Build" โค้ดให้เป็นไฟล์ติดตั้ง (`.apk` สำหรับ Android, `.ipa` สำหรับ iOS) แล้วนำไปส่งขึ้น Store (Google Play / App Store)

วิธีที่ง่ายที่สุดสำหรับ Expo คือใช้เครื่องมือชื่อ **EAS (Expo Application Services)** ครับ

## ขั้นตอนที่ 1: ติดตั้ง EAS CLI
เปิด Terminal แล้วรันคำสั่งนี้เพื่อติดตั้งเครื่องมือ (ทำครั้งเดียว):
```powershell
npm install -g eas-cli
```

## ขั้นตอนที่ 2: สมัครสมาชิกและ Login
1. สมัครสมาชิกที่ [expo.dev](https://expo.dev/signup) (ฟรี)
2. กลับมาที่ Terminal แล้ว Login:
```powershell
eas login
```

## ขั้นตอนที่ 3: ตั้งค่าโปรเจค (Configure)
รันคำสั่งนี้เพื่อสร้างไฟล์ตั้งค่า `eas.json`:
```powershell
eas build:configure
```
- เลือก **All** (หรือ Android/iOS ตามต้องการ)

## ขั้นตอนที่ 4: สร้างไฟล์ติดตั้ง (Build APK สำหรับ Android)
สำหรับมือใหม่ แนะนำให้ลอง Build เป็นไฟล์ `.apk` มาติดตั้งลงเครื่องตัวเองก่อนครับ (ยังไม่ต้องขึ้น Store)

1. แก้ไขไฟล์ `eas.json` ที่เพิ่งสร้างขึ้นมา ให้มีส่วน `preview` แบบนี้:
```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {}
  }
}
```

2. รันคำสั่ง Build:
```powershell
eas build -p android --profile preview
```

3. รอ... (อาจใช้เวลา 10-20 นาที)
4. เมื่อเสร็จแล้ว Expo จะให้ **Link Download** หรือ **QR Code** มาครับ
5. โหลดไฟล์ `.apk` ลงมือถือ Android แล้วติดตั้งเล่นได้เลย!

---

## เกร็ดความรู้เพิ่มเติม
- **iOS:** การ Build ลงเครื่อง iPhone จริง (ที่ไม่ใช่ Simulator) จะยุ่งยากกว่า Android มาก เพราะต้องมี **Apple Developer Account** ($99/ปี) ครับ
- **Google Play Store:** ค่าสมัคร $25 (จ่ายครั้งเดียว)
- **App Store:** ค่าสมัคร $99 (จ่ายรายปี)
