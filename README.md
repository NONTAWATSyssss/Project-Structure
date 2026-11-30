# STDLearning

Starter Project สำหรับ React, Vite, Tailwind CSS และ Express ใช้ Node.js 24.x และ npm workspaces สำหรับติดตั้งและรันทั้งสองฝั่งจากโฟลเดอร์หลัก

## เริ่มพัฒนา

```sh
npm ci
npm run dev
```

เปิดหน้าแรกที่ <http://127.0.0.1:5173> และหยุดทั้งสองฝั่งด้วย Ctrl+C บน Windows PowerShell ที่บล็อก `npm.ps1` ให้ใช้ `npm.cmd ci` และ `npm.cmd run dev`

เปิด <http://127.0.0.1:5173/api/health> เพื่อทดสอบการเชื่อมต่อ Vite จะส่งคำขอไปยัง Express ที่ `127.0.0.1:3000` และได้ HTTP 200 พร้อม JSON `{"status":"ok"}` โค้ด Frontend ใช้ `fetch('/api/health')` ได้

## โครงสร้างโปรเจกต์

### Frontend

| ตำแหน่งใน `frontend/` | หน้าที่ |
| --- | --- |
| `public/` | ไฟล์ที่เปิดผ่าน URL คงที่ เช่น `robots.txt` |
| `src/assets/` | รูป ฟอนต์ และไอคอนที่ import จากโค้ด |
| `src/components/` | UI ที่ใช้ร่วมกันหลายหน้า |
| `src/pages/` | หน้าและเนื้อหาเฉพาะหน้า เริ่มจาก `HomePage.jsx` |
| `src/hooks/` | Custom hooks |
| `src/context/` | React Context และ providers |
| `src/services/` | ฟังก์ชันเรียก API และบริการภายนอก |
| `src/utils/` | ฟังก์ชันช่วยงานทั่วไป |
| `src/layout/` | โครงหน้าที่ใช้ร่วมกัน เริ่มจาก `AppLayout.jsx` |
| `src/App.jsx` | ระบุหน้าและ layout ที่ใช้ |
| `src/main.jsx` | เริ่ม React และโหลด CSS |
| `src/index.css` | สไตล์ที่ใช้ทั้งแอปและการนำเข้า Tailwind CSS |
| `.env.example` | ตัวอย่างค่าที่ใช้กับ Vite proxy |
| `vite.config.js` | ตั้งค่า Vite, Tailwind CSS และ proxy สำหรับพัฒนา |

### Backend

| ตำแหน่งใน `backend/` | หน้าที่ |
| --- | --- |
| `src/config/` | การตั้งค่าแอป เริ่มจาก `http.js` ที่อ่าน `HOST` และตรวจสอบ `PORT` |
| `src/controllers/` | ตัวจัดการคำขอและคำตอบ HTTP |
| `src/models/` | โมเดลสำหรับการเข้าถึงข้อมูล |
| `src/routes/` | เส้นทาง API เริ่มจาก `health.js` |
| `src/middleware/` | Middleware ที่ใช้กับคำขอ HTTP |
| `src/services/` | กฎและขั้นตอนการทำงานของระบบ |
| `src/utils/` | ฟังก์ชันช่วยงานทั่วไป |
| `src/app.js` | ประกอบ Express และลงทะเบียนเส้นทาง |
| `src/server.js` | เริ่ม HTTP server |
| `.env.example` | ตัวอย่างค่า `HOST` และ `PORT` |

### Database และไฟล์ระดับโปรเจกต์

| ตำแหน่ง | หน้าที่ |
| --- | --- |
| `database/schema.sql` | ไฟล์ตั้งต้นสำหรับนิยามตารางเมื่อเริ่มใช้ฐานข้อมูล |
| `.gitignore` | ระบุไฟล์สำหรับเครื่องนักพัฒนาและไฟล์ผลลัพธ์ที่ Git ข้าม |
| `package.json` | กำหนด workspaces และคำสั่งของโปรเจกต์ |
| `package-lock.json` | ล็อกเวอร์ชัน dependencies ของทั้งสอง workspace |
| `README.md` | วิธีเริ่มใช้งานและแผนผังโปรเจกต์ |

โฟลเดอร์ที่รอไฟล์โค้ดมี `.gitkeep` เพื่อให้ปรากฏบน GitHub ดูแนวทางวางไฟล์เพิ่มเติมได้ใน [AGENTS.md](./AGENTS.md)

## Layout ของแต่ละหน้า

| หน้า | Layout | ใช้ร่วมกับ |
| --- | --- | --- |
| `HomePage` (`/`) | `AppLayout` | หน้าอื่นที่ใช้โครงหน้าหลักแบบเดียวกัน |

ดูว่าหน้าไหนใช้ layout อะไรได้จาก [App.jsx](./frontend/src/App.jsx) เก็บการจัดวางเฉพาะหน้าในไฟล์ของหน้านั้น เพิ่มไฟล์ใน `frontend/src/layout/` เมื่อมีหน้าที่ต้องใช้โครงหลักต่างออกไป เช่น ส่วน Dashboard ที่มีแถบเมนูด้านข้างร่วมกัน

## ตั้งค่า Environment

ค่าเริ่มต้นใช้ได้ทันที หากต้องปรับค่า ให้คัดลอก `.env.example` เป็น `.env` ใน `frontend/` หรือ `backend/` ตามฝั่งที่ต้องการ Git ติดตามเฉพาะไฟล์ตัวอย่าง

| ไฟล์ | ค่าที่ใช้ |
| --- | --- |
| `backend/.env` | `HOST` และ `PORT` สำหรับ Express ค่าเริ่มต้นคือ `127.0.0.1` และ `3000` |
| `frontend/.env` | `API_PROXY_TARGET` สำหรับระบุปลายทางของ Vite dev proxy ค่าเริ่มต้นคือ `http://127.0.0.1:3000` |

ถ้าเปลี่ยน `PORT` ใน `backend/.env` ให้ตั้ง `API_PROXY_TARGET` ใน `frontend/.env` ให้ตรงกัน หากตั้ง `PORT` จาก environment ของ shell ก่อนรัน `npm run dev` ทั้งสองฝั่งจะใช้พอร์ตนั้นเป็นค่าเริ่มต้นสำหรับ API โดย Vite ให้ `API_PROXY_TARGET` มีลำดับก่อน

## คำสั่งเพิ่มเติม

| คำสั่งจากโฟลเดอร์หลัก | ผลลัพธ์ |
| --- | --- |
| `npm run dev:frontend` | เปิด Vite อย่างเดียว |
| `npm run dev:backend` | เปิด Express และเริ่มใหม่เมื่อแก้ไฟล์ |
| `npm run build` | สร้างไฟล์ Frontend ใน `frontend/dist/` |
| `npm run start:backend` | เปิด Express แบบปกติ |

## นำขึ้นใช้งาน

ให้โฮสต์เสิร์ฟ `frontend/dist/` และส่งคำขอ `/api/*` จากโดเมนเดียวกันไปยัง Express โดยคงพาธ `/api` ไว้

ตั้ง `HOST=0.0.0.0` เมื่อแพลตฟอร์มต้องเชื่อมต่อกับ Express จากภายนอกคอนเทนเนอร์
