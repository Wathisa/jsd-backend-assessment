# My Understanding

## Submission Links

**Loom Video (must be set to public — anyone with the link):**
[paste your Loom video URL here]

---

## Questions

Answer each question in your own words. There are no trick questions.

The goal is not a perfect answer — it is an honest one. Write as if you are explaining to a friend who has never used Express. Completing this will prepare you for your video walkthrough.

Do not copy from documentation, your code comments, or AI output. If you are unsure about something, write what you do understand and note where the gap is.

---

**1. What does each HTTP method in your API mean — GET, POST, PUT or PATCH, and DELETE? Why do we use different methods instead of just using POST for everything?**

เพราะว่าแต่ละ HTTP method มีหน้าที่ต่างกันค่ะ

GET ใช้สำหรับขอข้อมูล เช่น ดูสินค้าทั้งหมด หรือดูสินค้าชิ้นเดียว
POST ใช้สำหรับสร้างข้อมูลใหม่ เช่น เพิ่มสินค้าใหม่เข้าไปใน array
PATCH ใช้สำหรับแก้ไขข้อมูลเดิมบางส่วน เช่น แก้ชื่อ ราคา หรือจำนวน
DELETE ใช้สำหรับลบข้อมูล เช่น ลบสินค้าตาม id

ที่เราไม่ใช้ POST สำหรับทุกอย่าง เพราะแต่ละ method ช่วยบอกความตั้งใจของ request ให้ชัดเจนขึ้น เวลาอ่านโค้ดหรือทดสอบ API จะเข้าใจง่ายกว่า ว่า request นี้ต้องการทำอะไร(อ่าน สร้าง แก้ไข หรือลบข้อมูล)

---

**2. What is `express.json()` and what would happen if you left it out?**

express.json() เป็น middleware ที่ช่วยให้ Express อ่านข้อมูล JSON ที่ส่งมากับ request body ได้

ใน API นี้เราใช้ req.body ตอนสร้างสินค้าใหม่ด้วย POST /products และตอนแก้ไขสินค้าด้วย PATCH /products/:id ถ้าไม่มี express.json() server จะอ่านข้อมูล JSON จาก body ไม่ได้ หรือ req.body อาจเป็น undefined ทำให้ไม่สามารถดึงค่า name, price, และ quantity มาใช้ได้

---

**3. What is the difference between `req.body`, `req.params`, and `req.query`? Give a real example from your API for each one.**

req.body คือข้อมูลที่ client ส่งมาใน body ของ request ใช้กับการสร้างหรือแก้ไขข้อมูล เช่น ตอน POST /products เราดึง name, price, และ quantity จาก req.body

req.params คือค่าที่มาจาก path ของ URL เช่น route /products/:id ถ้า client เรียก /products/2 ค่า id จะอยู่ใน req.params.id เราใช้ค่านี้เพื่อหาว่าสินค้าชิ้นไหนต้องถูกอ่าน แก้ไข หรือลบ

req.query คือค่าที่อยู่หลังเครื่องหมาย ? ใน URL เช่น /products?name=mug เราใช้ req.query.name เพื่อกรองสินค้าตามชื่อสินค้า

---

**4. What are HTTP status codes? List every status code you used in your API and explain why you chose it for that situation.**

HTTP status codes คือเลขที่ server ส่งกลับไปเพื่อบอกผลของ request ว่าสำเร็จหรือมีปัญหาอะไร

ใน API นี้ใช้:
200 ใช้เมื่อ request สำเร็จทั่วไป เช่น ดึงข้อมูลสินค้า แก้ไขสินค้า หรือลบสินค้าสำเร็จ
201 ใช้เมื่อสร้างสินค้าใหม่สำเร็จจาก POST /products เพราะ 201 หมายถึง Created
400 ใช้เมื่อ client ส่งข้อมูลมาไม่ครบหรือไม่ถูกต้อง เช่น ไม่ส่ง name หรือ price ตอนสร้างสินค้า
404 ใช้เมื่อหา product id ไม่เจอ เช่น client เรียก /products/99 แต่ไม่มีสินค้าที่มี id นั้น
500 ใช้ใน error handling middleware สำหรับ error ที่ไม่คาดคิดจากฝั่ง server

---

**5. What is middleware? Describe what it does in your own words and give one example from your code.**

Middleware คือ function ที่ทำงานระหว่าง request เข้ามาที่ server และก่อนที่ server จะส่ง response กลับไป หรือก่อนจะไปถึง route ถัดไป

ในโค้ดของเรามี middleware ที่เป็น request logger ใช้สำหรับแสดง method และ URL ของ request ใน terminal เช่น GET /products หรือ POST /products

หลังจาก middleware ทำงานเสร็จ ต้องเรียก next() เพื่อให้ Express ทำงานต่อไปยัง route ที่ตรงกับ request นั้น ถ้าไม่เรียก next() request อาจค้างอยู่และไม่ได้ response กลับไป

---

**6. Why does the order of middleware matter in Express? What could go wrong if it were in the wrong order?**

ลำดับของ middleware สำคัญ เพราะ Express ทำงานจากบนลงล่างตามลำดับที่เขียนในไฟล์
เช่น express.json() ต้องอยู่ก่อน routes ที่ใช้ req.body เพราะถ้าวางไว้หลัง route แล้ว route นั้นจะอ่าน body ไม่ได้
request logger ก็ควรวางก่อน routes เพื่อให้ log request ทุกครั้งที่มี request เข้ามา

ส่วน error handling middleware ควรวางไว้ท้ายสุดหลัง routes ทั้งหมด เพราะมันมีหน้าที่จัดการ error ที่เกิดขึ้นจาก middleware หรือ route ก่อนหน้า ถ้าวางผิดตำแหน่ง อาจไม่สามารถจับ error ได้ตามที่ต้องการ

---

**7. Walk through what happens on the server, step by step, when a POST request is sent to `/products`.**

เมื่อมี POST /products เข้ามา ขั้นตอนใน server คือ

- client ส่ง request มาที่ /products พร้อมกับ JSON body เช่น name, price, และ quantity
- express.json() อ่าน JSON body แล้วทำให้ข้อมูลนั้นอยู่ใน req.body
- route POST /products เริ่มทำงาน
- server ดึงค่า name, price, และ quantity จาก req.body
- server เช็กว่ามีข้อมูลที่จำเป็นครบมั้ย โดยเฉพาะ name และ price
- ถ้าข้อมูลไม่ครบ จะส่ง status 400 พร้อม message กลับไป
- ถ้าข้อมูลครบ server จะสร้าง product ใหม่ พร้อมสร้าง id
- product ใหม่ถูกเพิ่มเข้าไปใน array products
- server ส่ง product ใหม่กลับไปพร้อม status 201 เพราะเป็นการสร้างข้อมูลใหม่สำเร็จ

---

**8. What is CRUD? Map each operation to the HTTP method and route you used in your API.**

CRUD คือการทำงานพื้นฐานกับข้อมูล มี 4 อย่างคือ Create, Read, Update, Delete

ใน API ของฉัน mapping ได้แบบนี้

- Create คือการสร้างสินค้าใหม่ ใช้ POST /products
- Read คือการอ่านข้อมูล ใช้ GET /products เพื่อดูสินค้าทั้งหมด และ GET /products/:id เพื่อดูสินค้าชิ้นเดียว
- Update คือการแก้ไขสินค้า ใช้ PATCH /products/:id
- Delete คือการลบสินค้า ใช้ DELETE /products/:id

---

**9. How does your API respond when something goes wrong — for example, when a product with a given ID does not exist?**

ถ้ามีบางอย่างผิดพลาด API ของเราจะส่ง response เป็น JSON พร้อม status code ที่เหมาะสม
เช่น ถ้า client เรียก product id ที่ไม่มีอยู่ใน array API จะส่ง status 404 พร้อม message ว่า Product not found

ถ้า client ส่งข้อมูลไม่ครบตอนสร้างสินค้า เช่น ไม่มี name หรือ price API จะส่ง status 400 พร้อม message บอกว่า Name and price are required

และถ้าเกิด error ที่ไม่คาดคิดใน server จะมี error handling middleware ส่ง status 500 พร้อม message ว่า Something went wrong on the server

---

**10. What was the hardest part of building this API and what did you do to get past it?**

ส่วนที่ยากที่สุดสำหรับเราคือการแยกความเข้าใจระหว่าง req.body, req.params, และ req.query เพราะทั้งสามอย่างเป็นข้อมูลที่มาจาก client เหมือนกัน แต่มาจากคนละที่และใช้ในสถานการณ์ต่างกัน

เราค่อยๆแก้ด้วยการทำทีละ route แล้วใช้ REST Client ทดสอบทีละอัน เช่น ลอง POST เพื่อดู req.body, ลอง GET /products/:id เพื่อดู req.params, และลอง GET /products?name=mug เพื่อดู req.query

การทดสอบทีละขั้นทำให้เห็นภาพชัดขึ้นว่าแต่ละส่วนทำงานยังไง ช่วยให้เข้าใจ flow ของ API มากขึ้นค่ะ
