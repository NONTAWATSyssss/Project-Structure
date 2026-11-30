# Project-Structure

**โครงเริ่มต้นสำหรับเว็บ Full-stack** ใช้ React, Vite และ Tailwind CSS ทำหน้าเว็บ และใช้ Express ทำ API ทั้งสองฝั่งอยู่ใน npm workspaces เดียวกัน จึงติดตั้งและรันจากโฟลเดอร์หลักได้

: [🚀 เริ่มใช้งาน](#quick-start) 
: [🗂️ โครงสร้าง](#project-structure) 
: [🧩 เพิ่มฟีเจอร์](#add-a-feature) 
: [⚙️ ตั้งค่า](#environment) 
: [🌐 นำขึ้นใช้งาน](#deployment)

<a name="quick-start"></a>

## 🚀 เริ่มใช้งาน

ใช้ **Node.js 24.x** และ npm ที่มาพร้อมกัน เปิดเทอร์มินัลที่โฟลเดอร์หลักของโปรเจกต์ แล้วรัน

```sh
npm ci
npm run dev
```

| เปิดในเบราว์เซอร์ | ใช้ตรวจสอบ |
| --- | --- |
| [หน้าแรก](http://127.0.0.1:5173/) | Vite เปิดหน้าเว็บ STDLearning |
| [API ผ่าน Vite](http://127.0.0.1:5173/api/health) | Vite ส่งคำขอต่อไปถึง Express ได้ |
| [API โดยตรง](http://127.0.0.1:3000/api/health) | Express ตอบ HTTP 200 พร้อม `{"status":"ok"}` |

กด **Ctrl+C** เพื่อหยุดทั้งสองฝั่ง

> [!TIP]
> ถ้า Windows PowerShell บล็อก `npm.ps1` ให้ใช้ `npm.cmd ci` และ `npm.cmd run dev` คำสั่ง npm อื่นในคู่มือนี้ใช้ `npm.cmd` ได้เช่นกัน

<a name="project-structure"></a>

## 🗂️ โครงสร้างโปรเจกต์

| ส่วน | รับผิดชอบอะไร |
| --- | --- |
| [frontend/](./frontend/) | แสดงหน้าเว็บ รับการโต้ตอบจากผู้ใช้ และเรียก API |
| [backend/](./backend/) | รับคำขอ ตรวจข้อมูล ทำงานตามกฎของระบบ และส่งคำตอบกลับ |
| [database/](./database/) | เก็บไฟล์สำหรับกำหนดโครงสร้างฐานข้อมูล |

โฟลเดอร์ที่เตรียมไว้สำหรับโค้ดในอนาคตมีไฟล์ `.gitkeep` เพื่อให้เห็นตำแหน่งบน GitHub

### 🎨 Frontend

| ตำแหน่งใน `frontend/` | ควรวางอะไร |
| --- | --- |
| `public/` | ไฟล์ที่ต้องเรียกผ่าน URL คงที่ เช่น `robots.txt` |
| `src/assets/` | รูป ฟอนต์ หรือไอคอนที่นำเข้าด้วย `import` จากโค้ด |
| `src/components/` | UI ชิ้นเล็กที่ใช้ร่วมกัน เช่น ปุ่ม ช่องกรอกข้อมูล หรือการ์ด |
| `src/pages/` | คอมโพเนนต์ระดับหน้าและการจัดวางเฉพาะหน้านั้น |
| `src/hooks/` | Custom hooks สำหรับพฤติกรรม React ที่ใช้ซ้ำ เช่น การจัดการสถานะฟอร์ม |
| `src/context/` | React Context และ providers สำหรับข้อมูลที่หลายส่วนของแอปต้องอ่านร่วมกัน |
| `src/services/` | ฟังก์ชันเรียก API เช่น `getCourses()` ที่หน้าหรือ hook นำไปใช้ |
| `src/utils/` | ฟังก์ชันช่วยงานทั่วไป เช่น การจัดรูปแบบวันที่ |
| `src/layout/` | โครงหน้าที่ใช้ร่วมกัน เช่น พื้นที่เนื้อหา เมนู หรือส่วนท้าย |
| `src/App.jsx` | ประกอบหน้าเข้ากับ layout |
| `src/main.jsx` | จุดเริ่ม React และตำแหน่งที่นำเข้า CSS หลัก |
| `src/index.css` | สไตล์ที่ใช้ทั้งแอปและจุดนำเข้า Tailwind CSS |
| `index.html` | เอกสาร HTML ที่มีจุดติดตั้งแอป React |
| `vite.config.js` | ตั้งค่า Vite, React, Tailwind CSS และ dev proxy |
| `.env.example` | ตัวอย่างค่าปลายทางของ dev proxy |
| `package.json` | Dependencies และคำสั่งของ Frontend |

#### หน้าไหนใช้ Layout อะไร

| URL | หน้า | Layout |
| --- | --- | --- |
| `/` | [HomePage.jsx](./frontend/src/pages/HomePage.jsx) | [AppLayout.jsx](./frontend/src/layout/AppLayout.jsx) |

[App.jsx](./frontend/src/App.jsx) เป็นจุดที่ระบุว่าแต่ละหน้าใช้ layout อะไร หน้าใหม่ที่ใช้โครงหลักเดียวกันสามารถใช้ `AppLayout` ร่วมกันได้ การจัดเนื้อหาเฉพาะหน้า เช่น การจัดหัวข้อ Home ไว้กึ่งกลาง ให้อยู่ในไฟล์ของหน้านั้น

### ⚙️ Backend

| ตำแหน่งใน `backend/` | ควรวางอะไร |
| --- | --- |
| `src/config/` | การตั้งค่าฝั่งเซิร์ฟเวอร์ เช่น `http.js` ที่อ่านและตรวจค่า `PORT` |
| `src/controllers/` | ตัวจัดการคำขอที่อ่านข้อมูลจาก HTTP เรียก service และส่งคำตอบ |
| `src/models/` | โมเดลที่ใช้แทนข้อมูลของแอปเมื่อเริ่มเชื่อมฐานข้อมูล |
| `src/routes/` | การจับคู่ HTTP method และ URL กับตัวจัดการคำขอ |
| `src/middleware/` | ขั้นตอนที่ใช้ซ้ำในหลาย route เช่น ตรวจสิทธิ์ก่อนทำงาน |
| `src/services/` | กฎของระบบ เช่น เงื่อนไขการลงทะเบียนเรียน |
| `src/utils/` | ฟังก์ชันช่วยงานทั่วไปที่ใช้ร่วมกันใน Backend |
| `src/app.js` | สร้าง Express app และลงทะเบียน routes |
| `src/server.js` | เปิดพอร์ตเพื่อรับคำขอ HTTP |
| `.env.example` | ตัวอย่างค่า `HOST` และ `PORT` |
| `package.json` | Dependencies และคำสั่งของ Backend |

### 🗄️ Database และไฟล์ระดับโปรเจกต์

| ตำแหน่ง | หน้าที่ |
| --- | --- |
| [database/schema.sql](./database/schema.sql) | ไฟล์ตั้งต้นสำหรับเพิ่มคำสั่ง `CREATE TABLE` เมื่อเริ่มทำฟีเจอร์ที่เก็บข้อมูล |
| [package.json](./package.json) | ประกาศ Frontend และ Backend เป็น workspaces และรวมคำสั่งที่รันจากโฟลเดอร์หลัก |
| [package-lock.json](./package-lock.json) | ล็อกเวอร์ชัน dependencies ที่ `npm ci` ใช้ติดตั้ง |
| [.gitignore](./.gitignore) | ระบุไฟล์ที่ Git ข้าม เช่น `node_modules/`, `dist/` และไฟล์ `.env` บนเครื่อง |
| [AGENTS.md](./AGENTS.md) | แนวทางวางไฟล์สำหรับคนที่เข้ามาแก้โปรเจกต์ |
| `README.md` | คู่มือเริ่มต้นใช้งานและคำอธิบายโครงสร้างโปรเจกต์ |

<a name="add-a-feature"></a>

## 🧩 เพิ่มฟีเจอร์ใหม่

### จากหน้าเว็บถึง API

ตอนพัฒนา เมื่อ Frontend เรียก `fetch('/api/health')` เบราว์เซอร์จะส่งคำขอไปที่ Vite พอร์ต `5173` จากนั้น Vite ส่งต่อคำขอไปที่ Express พอร์ต `3000` ตามค่าเริ่มต้น [app.js](./backend/src/app.js) ลงทะเบียน route และ [health.js](./backend/src/routes/health.js) ส่ง `{"status":"ok"}` กลับมา

### ตัวอย่างการเพิ่มหน้ารายการคอร์ส

1. สร้างหน้าใน `frontend/src/pages/` แล้วกำหนด layout ใน `App.jsx`
2. วางฟังก์ชันเรียก `/api/courses` ใน `frontend/src/services/`
3. ประกาศเส้นทางใน `backend/src/routes/` และลงทะเบียนกับ `app.js` หากเริ่มมีกฎของระบบ ให้เก็บกฎไว้ใน `backend/src/services/`
4. เมื่อฟีเจอร์ต้องเก็บข้อมูล ให้กำหนดตารางใน `database/schema.sql`

<a name="environment"></a>

## ⚙️ การตั้งค่าและคำสั่ง

ค่าเริ่มต้นใช้พัฒนาได้ทันที หากต้องเปลี่ยนค่า ให้คัดลอก `.env.example` เป็น `.env` ในโฟลเดอร์ของฝั่งนั้น แล้วเริ่มโปรเซสใหม่

| ไฟล์บนเครื่อง | ตัวแปร | ค่าเริ่มต้น |
| --- | --- | --- |
| `backend/.env` | `HOST` และ `PORT` สำหรับ Express | `127.0.0.1` และ `3000` |
| `frontend/.env` | `API_PROXY_TARGET` สำหรับ Vite dev proxy | `http://127.0.0.1:3000` |

ถ้าเปลี่ยน `PORT` ใน `backend/.env` เช่นเป็น `3001` ให้ตั้ง `API_PROXY_TARGET=http://127.0.0.1:3001` ใน `frontend/.env` ด้วย หากกำหนด `PORT` จาก shell ก่อนรัน `npm run dev` Vite จะใช้พอร์ตนั้นเป็นค่าเริ่มต้นของ proxy และใช้ `API_PROXY_TARGET` ก่อนเมื่อกำหนดไว้

| คำสั่งจากโฟลเดอร์หลัก | ใช้เมื่อ |
| --- | --- |
| `npm ci` | ติดตั้ง dependencies จาก lockfile |
| `npm run dev` | พัฒนาทั้ง Frontend และ Backend พร้อมกัน |
| `npm run dev:frontend` | เปิด Vite อย่างเดียว |
| `npm run dev:backend` | เปิด Express และรีสตาร์ตเมื่อแก้โค้ด |
| `npm run build` | สร้างไฟล์ Frontend ใน `frontend/dist/` |
| `npm run start:backend` | รัน Express แบบปกติสำหรับใช้งานบนเซิร์ฟเวอร์ |

<a name="deployment"></a>

## 🌐 นำขึ้นใช้งาน

1. รัน `npm run build` แล้วให้โฮสต์เสิร์ฟไฟล์จาก `frontend/dist/`
2. รัน Express ด้วย `npm run start:backend` และตั้งค่า `HOST` กับ `PORT` ให้ตรงกับแพลตฟอร์ม ใช้ `HOST=0.0.0.0` เมื่อแพลตฟอร์มต้องเชื่อมเข้ามาจากภายนอกคอนเทนเนอร์
3. ตั้งโฮสต์หรือ reverse proxy ให้ส่ง `/api/*` จากโดเมนเดียวกับเว็บไปยัง Express โดยคงส่วน `/api` ไว้ Frontend จึงเรียก `fetch('/api/...')` ได้เหมือนตอนพัฒนา
