import * as readline from "readline/promises";
// 1. เปลี่ยนฟังก์ชันเป็นแบบ async
const makeUser = async () => {
    // ใช้ readline แบบ promises
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    // 2. ใช้ await เพื่อ "หยุดรอ" ให้ผู้ใช้พิมพ์จนเสร็จทีละบรรทัด
    const nameInput = await rl.question("กรุณากรอกชื่อของคุณ: ");
    const ageInput = await rl.question("กรุณากรอกอายุของคุณ: ");
    rl.close();
    let user = {
        id: 1,
        name: nameInput,
        age: Number(ageInput),
        createdAt: new Date(),
        greet() {
            console.log(`สวัสดี ${this.name} อายุ ${this.age} ปี`);
        },
    };
    // 3. ส่งคืน (return) Object กลับไป
    return user;
};
// 4. สร้างฟังก์ชันหลัก (main) เพื่อเรียกใช้งาน async
const main = async () => {
    const user1 = await makeUser(); // รอจนกว่า makeUser จะทำงานเสร็จ
    user1.greet(); // ถึงจะเรียกคำสั่งนี้
};
main();
//# sourceMappingURL=index.js.map