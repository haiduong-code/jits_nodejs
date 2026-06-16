/**
 * Bài 2: Function & Array Methods
 * Day 1 - JavaScript Cơ bản
 */

// ============================================================
// Bài 2.1: Viết function theo 3 cách
// ============================================================

// TODO: Tính diện tích hình chữ nhật - viết theo 3 cách:
// a) Function declaration
// b) Function expression
// c) Arrow function

// TODO: Kiểm tra số chẵn lẻ - viết theo 3 cách

// TODO: Đảo ngược chuỗi - viết theo 3 cách
// Gợi ý: str.split("").reverse().join("")

// ============================================================
// Bài 2.2: Array methods
// ============================================================

const products = [
  { id: 1, name: "Laptop", price: 25000000, category: "tech", inStock: true },
  { id: 2, name: "Phone", price: 15000000, category: "tech", inStock: false },
  { id: 3, name: "Desk", price: 5000000, category: "furniture", inStock: true },
  { id: 4, name: "Chair", price: 3000000, category: "furniture", inStock: true },
  { id: 5, name: "Monitor", price: 8000000, category: "tech", inStock: true },
];

// a) Lấy danh sách tên tất cả sản phẩm (dùng map)
// TODO:
const allNames = null; // thay null bằng code của bạn

// b) Lọc sản phẩm còn hàng (dùng filter)
// TODO:
const inStockProducts = null;

// c) Lọc sản phẩm category "tech" VÀ còn hàng (dùng filter)
// TODO:
const techInStock = null;

// d) Tính tổng giá trị tất cả sản phẩm còn hàng (dùng filter + reduce)
// TODO:
const totalValue = null;

// e) Tìm sản phẩm đắt nhất (dùng reduce)
// TODO:
const mostExpensive = null;

// f) Sắp xếp sản phẩm theo giá tăng dần (dùng sort - chú ý không mutate mảng gốc)
// TODO:
const sortedByPrice = null;

// Log tất cả kết quả để kiểm tra
console.log("All names:", allNames);
console.log("In stock:", inStockProducts?.map(p => p.name));
console.log("Tech in stock:", techInStock?.map(p => p.name));
console.log("Total value:", totalValue?.toLocaleString("vi-VN"), "VND");
console.log("Most expensive:", mostExpensive?.name);
console.log("Sorted:", sortedByPrice?.map(p => `${p.name}: ${p.price}`));

// ============================================================
// Bài 2.3: Destructuring trong function
// ============================================================

// TODO: Viết function printUserInfo nhận vào object user có cấu trúc:
// { firstName, lastName, age, address: { city, district } }
// Log ra: "Nguyen Van A (25 tuoi) - Quan 1, HCM"
// Dùng destructuring trong parameter của function

function printUserInfo(user) {
  // TODO: destructure và log
}

// Test:
printUserInfo({
  firstName: "Van A",
  lastName: "Nguyen",
  age: 25,
  address: { city: "HCM", district: "Quan 1" },
});
// Expected: "Nguyen Van A (25 tuoi) - Quan 1, HCM"
