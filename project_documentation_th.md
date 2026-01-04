# เอกสารประกอบโครงการ (Project Documentation) - Fantar

**ชื่อโครงงาน:** Fantar - Premium Furniture E-Commerce  
**รายวิชา:** Web Technology  
**ผู้จัดทำ:** นายณัฐวัฒน์ มายูร (Nathawat Mayoon)  
**รหัสนิสิต:** 67312168  
**คณะ:** เทคโนโลยีสารสนเทศ (Information Technology)  
**มหาวิทยาลัย:** มหาวิทยาลัยนเรศวร (Naresuan University)

---

## 1. บทนำ (Introduction)

**Fantar** คือเว็บไซต์อีคอมเมิร์ซสำหรับจำหน่ายเฟอร์นิเจอร์ระดับพรีเมียม (Premium Furniture) ที่เน้นการออกแบบที่ทันสมัย เรียบหรู และใช้งานง่าย (User-Friendly) พัฒนาขึ้นโดยใช้เทคโนโลยี HTML, CSS และ JavaScript โดยไม่มีการใช้ Framework ขนาดใหญ่ เพื่อแสดงทักษะพื้นฐานในการพัฒนาเว็บไซต์อย่างลึกซึ้ง

### เทคโนโลยีที่ใช้ (Tech Stack)
*   **HTML5:** โครงสร้างหลักของเว็บไซต์
*   **CSS3 (Vanilla):** การตกแต่งดีไซน์ทั้งหมด รวมถึง Animations และ Responsive Layout
*   **JavaScript (Vanilla):** ลอจิกการทำงานของเว็บไซต์ เช่น ตะกร้าสินค้า, การค้นหา, และการแสดงผลข้อมูลแบบ Dynamic
*   **GSAP (GreenSock Animation Platform):** ไลบรารีสำหรับสร้าง Animation ที่ลื่นไหลและสวยงาม

---

## 2. หน้าจอหลัก (Dashboard / Home Page)

หน้าแรกของเว็บไซต์ถูกออกแบบมาให้ดึงดูดสายตาด้วย **Hero Banner** ขนาดใหญ่ และส่วน **Quick Access** สำหรับเข้าถึงเมนูต่างๆ ได้ง่าย

**จุดเด่น:**
*   **Sidebar Navigation:** เมนูด้านซ้ายช่วยให้การนำทางไปยังหน้าต่างๆ สะดวกและรวดเร็ว
*   **Dynamic Product Grid:** แสดงรายการสินค้าแนะนำและสินค้าขายดี
*   **Currency:** รองรับการแสดงผลราคาแบบเงินบาท (฿)

![Home Page](/C:/Users/kitno/.gemini/antigravity/brain/6cab7c9d-b2e6-44f6-b9f4-c92252171d5a/doc_home_1767505505335.png)

---

## 3. ระบบสินค้าและการค้นหา (Category & Search)

หน้ารวมสินค้าช่วยให้ผู้ใช้สามารถค้นหาสินค้าที่ต้องการได้อย่างรวดเร็ว

### ฟีเจอร์หลัก (Key Features)
*   **Smart Filtering:** ปุ่มกรองหมวดหมู่สินค้า (เช่น Chairs, Tables, Lighting) ที่ทำงานแบบ Real-time
*   **Pagination:** ระบบแบ่งหน้าสินค้า (8 รายการต่อหน้า) เพื่อไม่ให้หน้าเว็บยาวเกินไป
*   **Grid Layout:** การจัดวางสินค้าที่เป็นระเบียบ โดยมีการแก้ปัญหา Grid Alignment ให้เท่ากันทุกแถว

![Category Page](/C:/Users/kitno/.gemini/antigravity/brain/6cab7c9d-b2e6-44f6-b9f4-c92252171d5a/doc_category_1767505518186.png)

---

## 4. หน้ารายละเอียดสินค้า (Product Details)

เมื่อผู้ใช้คลิกที่สินค้าใดๆ ระบบจะพามายังหน้ารายละเอียดสินค้านั้นๆ (Dynamic Routing ผ่าน JavaScript)

**ฟังก์ชันการทำงาน:**
*   **Dynamic Content:** แสดงรูปภาพ, ชื่อ, ราคา และหมวดหมู่ที่ตรงกับสินค้าที่คลิกเข้ามา
*   **Image Zoom:** เอฟเฟกต์ขยายภาพสินค้าเมื่อนำเมาส์ไปชี้
*   **Quantity Control:** ปุ่มเพิ่ม/ลด จำนวนสินค้าที่ต้องการซื้อ

![Product Details](/C:/Users/kitno/.gemini/antigravity/brain/6cab7c9d-b2e6-44f6-b9f4-c92252171d5a/doc_details_1767505533293.png)

---

## 5. ระบบตะกร้าสินค้า (Shopping Cart)

ระบบตะกร้าสินค้าที่คำนวณราคาแบบ Real-time และบันทึกข้อมูลลงใน `localStorage` ของ Browser ทำให้ข้อมูลไม่หายเมื่อปิดหน้าเว็บ

**จุดเด่น:**
*   **Animation:** เมื่อกด "Add to Cart" จะมี Animation สินค้าลอยลงตะกร้า (Fly-to-Cart)
*   **Calculations:** คำนวณราคารวม (Subtotal) และค่าจัดส่งให้อัตโนมัติเป็นสกุลเงินบาท (฿)

![Cart Page](/C:/Users/kitno/.gemini/antigravity/brain/6cab7c9d-b2e6-44f6-b9f4-c92252171d5a/doc_cart_1767505547800.png)

---

## 6. แบบฟอร์มขอสินค้า (Request Product)

หน้าสำหรับให้ลูกค้าส่งคำขอสินค้าสั่งทำพิเศษ (Custom Products)

**การออกแบบ:**
*   **Premium Form UI:** ใช้ Input Field ที่มีความโค้งมนและสะอาดตา
*   **File Upload Area:** พื้นที่สำหรับอัปโหลดรูปภาพอ้างอิง
*   **Validation:** ตรวจสอบข้อมูลก่อนส่งฟอร์ม

![Request Page](/C:/Users/kitno/.gemini/antigravity/brain/6cab7c9d-b2e6-44f6-b9f4-c92252171d5a/doc_request_1767505563366.png)

---

## 7. เกี่ยวกับผู้พัฒนา (About Me)

หน้าแนะนำตัวผู้พัฒนาเว็บไซต์ ซึ่งเป็นการนำเสนอโปรไฟล์ในรูปแบบ Portfolio

**การปรับปรุงล่าสุด:**
*   **Animated Header:** ส่วนหัวที่มีการไล่สี (Gradient) แบบเคลื่อนไหว (Pink-Peach-Purple)
*   **Student Identity:** แสดงป้าย "Student ID" และข้อมูลสถาบันการศึกษาอย่างชัดเจน
*   **Badges & Icons:** ใช้ไอคอนจาก FontAwesome เพื่อความสวยงามในส่วน Education และ Skills

![About Me](/C:/Users/kitno/.gemini/antigravity/brain/6cab7c9d-b2e6-44f6-b9f4-c92252171d5a/doc_about_1767505579271.png)

---

## 8. ระบบสมาชิก (Authentication)

หน้าเข้าสู่ระบบ (Login) และสมัครสมาชิก (Register) ที่ออกแบบโดยเน้นความสวยงามของการแบ่งสัดส่วนหน้าจอ (Split Screen Layout)

![Login Page](/C:/Users/kitno/.gemini/antigravity/brain/6cab7c9d-b2e6-44f6-b9f4-c92252171d5a/doc_login_page_1767505596926.png)
