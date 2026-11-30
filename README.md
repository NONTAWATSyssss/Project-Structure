# STDLearning

Starter Project สำหรับ React, Vite, Tailwind CSS และ Express ใช้ Node.js 24.x และ npm workspaces สำหรับติดตั้งและรันทั้งสองฝั่งจากโฟลเดอร์หลัก

## เริ่มพัฒนา

```sh
npm ci
npm run dev
```

เปิดหน้าแรกที่ <http://127.0.0.1:5173> และหยุดทั้งสองฝั่งด้วย Ctrl+C บน Windows PowerShell ที่บล็อก `npm.ps1` ให้ใช้ `npm.cmd ci` และ `npm.cmd run dev`

เปิด <http://127.0.0.1:5173/api/health> เพื่อทดสอบการเชื่อมต่อ Vite จะส่งคำขอไปยัง Express ที่ `127.0.0.1:3000` และได้ HTTP 200 พร้อม JSON `{"status":"ok"}` โค้ด Frontend ใช้ `fetch('/api/health')` ได้

## ตำแหน่งไฟล์

| ตำแหน่ง | หน้าที่ |
| --- | --- |
| `frontend/src/main.jsx` | เริ่ม React และโหลด CSS |
| `frontend/src/App.jsx` | ประกอบหน้าระดับแอป |
| `frontend/src/layout/AppLayout.jsx` | โครงหน้าหลักที่ใช้ร่วมกันได้ |
| `frontend/src/pages/HomePage.jsx` | หน้าแรกที่ใช้เป็นจุดเริ่มต้น |
| `frontend/vite.config.js` | ตั้งค่า Vite, Tailwind CSS และ proxy สำหรับพัฒนา |
| `backend/src/app.js` | ประกอบ Express และลงทะเบียนเส้นทาง |
| `backend/src/config/http.js` | อ่านค่า `HOST` และตรวจสอบ `PORT` |
| `backend/src/routes/health.js` | ตรวจสอบว่า API ตอบสนอง |
| `backend/src/server.js` | เริ่ม HTTP server |

เพิ่มหน้าใน `frontend/src/pages/` และเพิ่ม API ใน `backend/src/routes/` ได้เลย ดูแนวทางเพิ่มเติมใน [AGENTS.md](./AGENTS.md)

## Layout ของแต่ละหน้า

| หน้า | Layout | ใช้ร่วมกับ |
| --- | --- | --- |
| `HomePage` (`/`) | `AppLayout` | หน้าอื่นที่ใช้โครงหน้าหลักแบบเดียวกัน |

ดูว่าหน้าไหนใช้ layout อะไรได้จาก [App.jsx](./frontend/src/App.jsx) เก็บการจัดวางเฉพาะหน้าในไฟล์ของหน้านั้น เพิ่มไฟล์ใน `frontend/src/layout/` เมื่อมีหน้าที่ต้องใช้โครงหลักต่างออกไป เช่น ส่วน Dashboard ที่มีแถบเมนูด้านข้างร่วมกัน

## โฟลเดอร์สำหรับต่อยอด

สร้างแต่ละโฟลเดอร์เมื่อมีไฟล์แรกที่ใช้งานจริง

| ตำแหน่ง | ใช้เมื่อ |
| --- | --- |
| `frontend/public/` | มีไฟล์ที่ต้องเปิดผ่าน URL คงที่ เช่น `robots.txt` |
| `frontend/src/assets/` | มีรูป ฟอนต์ หรือไอคอนที่ import จากโค้ด |
| `frontend/src/components/` | มี UI ที่ใช้ร่วมกันหลายหน้า เช่น ปุ่มหรือช่องกรอกข้อมูล |
| `frontend/src/services/` | มีฟังก์ชันเรียก API ที่ใช้ร่วมกันหลายฟีเจอร์ |
| `frontend/src/features/<ชื่อฟีเจอร์>/` | ฟีเจอร์หนึ่งมี UI, hooks หรือการเรียก API เฉพาะของตัวเองหลายไฟล์ |
| `frontend/src/hooks/` | มี custom hooks ที่ใช้ร่วมกันหลายฟีเจอร์ |
| `frontend/src/context/` | ใช้ React Context สำหรับข้อมูลที่หลายส่วนของแอปต้องอ่านร่วมกัน |
| `frontend/src/redux/` | เลือกใช้ Redux สำหรับ state ของแอป |
| `frontend/src/utils/` หรือ `backend/src/utils/` | มีฟังก์ชันช่วยงานที่ใช้ร่วมกันในฝั่งนั้น |
| `backend/src/controllers/` | ตัวจัดการคำขอเริ่มแยกจากการประกาศ route |
| `backend/src/middleware/` | มี middleware ที่ใช้ร่วมกันหลาย route |
| `backend/src/services/` | มีกฎของระบบที่ต้องเรียกใช้จาก route หรือ controller |
| `backend/src/models/` | ใช้ ORM ที่มีโมเดลหรือ schema ในโค้ด Backend |
| `database/` | เริ่มเก็บ schema และ migrations ของฐานข้อมูล |

## คำสั่งเพิ่มเติม

| คำสั่งจากโฟลเดอร์หลัก | ผลลัพธ์ |
| --- | --- |
| `npm run dev:frontend` | เปิด Vite อย่างเดียว |
| `npm run dev:backend` | เปิด Express และเริ่มใหม่เมื่อแก้ไฟล์ |
| `npm run build` | สร้างไฟล์ Frontend ใน `frontend/dist/` |
| `npm run start:backend` | เปิด Express แบบปกติ |

## นำขึ้นใช้งาน

ให้โฮสต์เสิร์ฟ `frontend/dist/` และส่งคำขอ `/api/*` จากโดเมนเดียวกันไปยัง Express โดยคงพาธ `/api` ไว้

Express อ่าน `HOST` และ `PORT` จาก environment ค่าเริ่มต้นคือ `127.0.0.1` และ `3000` ตามลำดับ ตั้ง `HOST=0.0.0.0` เมื่อแพลตฟอร์มต้องเชื่อมต่อจากภายนอกคอนเทนเนอร์ ขณะพัฒนา หากต้องเปลี่ยนพอร์ต Backend ให้ตั้ง `PORT` ก่อนรัน `npm run dev` เพื่อให้ทั้ง Express และ Vite ใช้พอร์ต API เดียวกัน
