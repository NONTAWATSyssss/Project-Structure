# แนวทางจัดไฟล์ใน STDLearning

ใช้ตำแหน่งใน [README.md](./README.md) สำหรับจัดไฟล์ตามหน้าที่

## Frontend

- `src/main.jsx` เริ่ม React และโหลด CSS ส่วน `src/App.jsx` ระบุ layout ของหน้าและตั้งค่า routing เมื่อมีหลายหน้า
- วางหน้าที่ผู้ใช้เปิดได้ใน `src/pages/` เก็บโค้ดเฉพาะหน้าไว้กับหน้านั้น และเก็บ UI ที่ใช้ร่วมกันหลายหน้าใน `src/components/`
- วางไฟล์ layout โดยตรงใน `src/layout/` ให้หน้าที่มีโครงหลักเหมือนกันใช้ layout เดียวกัน และเพิ่มไฟล์ layout เมื่อมีหน้าใช้งานจริงที่ต้องการโครงต่างออกไป อัปเดตตารางใน README เมื่อเพิ่มหน้าหรือเปลี่ยน layout
- วางโค้ดเรียก API ใน `src/services/` โดยเรียกผ่านพาธ `/api/...` เก็บ custom hooks ใน `src/hooks/` และ React Context ใน `src/context/`

## Backend

- `src/app.js` ประกอบ Express และลงทะเบียน router ส่วน `src/server.js` เปิดพอร์ตด้วยค่าที่อ่านและตรวจใน `src/config/http.js`
- วาง HTTP routes ใน `src/routes/` เมื่อ route เริ่มมีหลายหน้าที่ ให้ย้ายโค้ดรับคำขอไป `src/controllers/` วางกฎของระบบใน `src/services/` และเก็บ middleware ที่ใช้ร่วมกันใน `src/middleware/`
- เมื่อเริ่มใช้ฐานข้อมูล ให้เก็บ schema และ migrations ใน `database/` ที่รากโปรเจกต์ และเก็บโมเดลของแอปใน `backend/src/models/` เมื่อใช้ ORM ที่มีโมเดลในโค้ด
