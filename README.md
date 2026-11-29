# STDLearning

Starter Project สำหรับ React, Vite, Tailwind CSS และ Express ใช้ Node.js 24.x และ npm ที่มาพร้อมกับ Node.js

Frontend อยู่ใน `frontend/` และ Express API อยู่ใน `backend/` ดูหน้าที่ของแต่ละโฟลเดอร์ใน [แนวทางจัดไฟล์](./AGENTS.md)

## เริ่มพัฒนา

รันจากโฟลเดอร์หลักของโปรเจกต์

```sh
npm install
npm run dev
```

บน Windows PowerShell ที่บล็อก `npm.ps1` ให้ใช้ `npm.cmd install` และ `npm.cmd run dev` จากโฟลเดอร์เดียวกัน คำสั่ง npm อื่นในคู่มือนี้ใช้ `npm.cmd` แทนได้เช่นกัน

เมื่อโคลนโปรเจกต์จาก GitHub ให้ใช้ `npm ci` เพื่อติดตั้งตามเวอร์ชันใน `package-lock.json` แล้วเริ่มงานด้วย `npm run dev`

เปิดหน้าแรกที่ <http://127.0.0.1:5173> ส่วน Backend อยู่ที่ <http://127.0.0.1:3000> กด Ctrl+C เพื่อหยุดทั้งสองฝั่ง

## ตรวจสอบ API ผ่าน Frontend

ขณะที่ทั้งสองฝั่งทำงาน เปิด <http://127.0.0.1:5173/api/health> ในเบราว์เซอร์ Vite จะส่งคำขอไปยัง Express และส่งผล HTTP 200 พร้อม JSON `{"status":"ok"}` กลับมา โค้ดใน Frontend เรียกเส้นทางเดียวกันได้ด้วย `fetch('/api/health')`

## คำสั่งอื่น

| คำสั่งจากโฟลเดอร์หลัก | ผลลัพธ์ |
| --- | --- |
| `npm run dev:frontend` | เปิด Vite อย่างเดียว |
| `npm run dev:backend` | เปิด Express และเริ่มใหม่เมื่อแก้ไขไฟล์ |
| `npm run build` | สร้างไฟล์ Frontend สำหรับ production ใน `frontend/dist/` |
