/**
 * Bài 1: Biến & Kiểu dữ liệu
 * Day 1 - JavaScript Cơ bản
 */

// ============================================================
// Bài 1.1: Khai báo biến
// Tạo các biến sau và log kết quả ra console
// ============================================================

// TODO: Khai báo họ tên đầy đủ của bạn (dùng const)
// TODO: Khai báo tuổi (dùng let)
// TODO: Khai báo có phải lập trình viên không (dùng const, kiểu boolean)
// TODO: Khai báo danh sách kỹ năng (dùng const, kiểu array)

const fullName = "Hai Duong";
let age = 21;
const job = "lap trinh vien";
const isProgrammer = true;
const skills = ["JavaScript", "Node.js", "Reactjs"];

console.log("Ho ten:", fullName);
console.log("Tuoi:", age);
console.log("La lap trinh vien:", isProgrammer);
console.log("Ky nang:", skills);

// ============================================================
// Bài 1.2: Template literals
// ============================================================

// TODO: Tạo string mô tả bản thân dùng template literal
// Ví dụ: "Tôi là Nguyen Van A, 22 tuổi, là lập trình viên"
const description = `Tôi là ${fullName}, ${age} tuổi, là ${job}`;

console.log(description); 
// Output: "Tôi là Nguyen Van A, 22 tuổi, là lập trình viên"

// ============================================================
// Bài 1.3: Phép toán cơ bản
// ============================================================

// TODO: Khai báo 2 số bất kỳ
// TODO: Tính và log: tổng, hiệu, tích, thương
// TODO: Dùng Math.round(), Math.floor(), Math.ceil() với số thập phân
let a = 10;
let b = 15;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(b/a);

console.log(Math.round(b/a));
console.log(Math.floor(b/a));
console.log(Math.ceil(b/a));



// ============================================================
// Bài 1.4: Kiểm tra kiểu dữ liệu
// ============================================================

// TODO: Viết function checkType(value) nhận vào một giá trị
// Log ra kiểu dữ liệu của giá trị đó
// Xử lý đặc biệt: null phải log "null" (không phải "object")
//                 Array phải log "array" (không phải "object")

function checkType(value) {
  // TODO: implement
  if (value === null) {
    console.log("null");
  } else if (Array.isArray(value)) {
    console.log("array");
  } else {
    console.log(typeof value);
  }
}
checkType("hello")
checkType(42)
checkType(true)
checkType(null)
checkType(undefined)
checkType([1, 2, 3])
checkType({ a: 1 }) 

// Test cases (sau khi viết xong, kết quả phải đúng):
// checkType("hello")   -> "string"
// checkType(42)        -> "number"
// checkType(true)      -> "boolean"
// checkType(null)      -> "null"
// checkType(undefined) -> "undefined"
// checkType([1,2,3])   -> "array"
// checkType({a: 1})    -> "object"
