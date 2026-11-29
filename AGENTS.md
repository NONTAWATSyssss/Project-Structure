# แนวทางจัดไฟล์ใน STDLearning

วางโค้ดตามหน้าที่ แม้โค้ดสองส่วนจะเกี่ยวกับฟีเจอร์เดียวกัน ให้แยกส่วนแสดงผล การเรียก API และการรับคำขอฝั่งเซิร์ฟเวอร์ออกจากกัน

## Frontend

- `src/main.jsx` เริ่ม React โหลด `src/index.css` และติดตั้ง provider ระดับแอปเมื่อมีการใช้งาน ส่วน `src/App.jsx` เลือกหน้าและ layout
- จัดหน้าหลักใน `src/pages/main/` หน้าช่วยเหลือใน `src/pages/support/` และหน้าอื่นใน `src/pages/others/`
- ใน `src/components/layout/` ให้เก็บโครงหน้าหลักใน `app-layout/` และแยกโครงหน้าแต่ละแบบไว้ใน `layout-one/` ถึง `layout-six/`
- เก็บชิ้นส่วน UI พื้นฐานใน `src/components/ui/` และคอมโพเนนต์ของแอปที่ใช้ร่วมกันหลายหน้าใน `src/components/shared/`
- เก็บ React context ใน `src/contexts/` และ custom hooks ใน `src/hooks/` แยกฟังก์ชันช่วยงานและฟังก์ชันเรียก API ไว้คนละไฟล์ตามหน้าที่ใน `src/utils/` โดยเรียก API ผ่าน URL แบบ relative
- เก็บการตั้งค่าภาษาใน `src/i18n/` และข้อความแปลใน `src/messages/`
- เก็บไอคอนใน `src/assets/icons/` และรูปภาพที่ import จากโค้ดใน `src/assets/images/`
- เก็บรูปและฟอนต์ที่ต้องการ URL คงที่ใน `public/images/` และ `public/fonts/`

## Backend

- ให้ `backend/src/server.js` ประกอบ Express ลงทะเบียน router และเปิดพอร์ต
- เก็บตัวจัดการเส้นทางใน `backend/src/routes/` แยกตามกลุ่ม API และเก็บ middleware ที่ใช้ข้ามเส้นทางใน `backend/src/middleware/`
