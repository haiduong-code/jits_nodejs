/**
 * Bài 4.3: Node.js Built-in Modules
 * Sử dụng fs và path
 */

const fs = require("fs");
const path = require("path");

// ============================================================
// Task 1: Đọc file hiện tại và log số dòng
// ============================================================

// TODO: Đọc file này (file-ops.js) và log ra số dòng
// Dùng fs.readFileSync() hoặc fs.promises.readFile()
// Gợi ý: content.split("\n").length
async function countFileLines() {
  try {
    const content = await fs.promises.readFile(__filename, "utf8");
    
    const lineCount = content.split("\n").length;
    console.log(`Số dòng của file hiện tại là: ${lineCount}`);
    
  } catch (error) {
    console.error("Đã xảy ra lỗi khi đọc file:", error.message);
  }
}
countFileLines();
// ============================================================
// Task 2: Tạo file output.txt chứa timestamp
// ============================================================

// TODO: Tạo file output.txt trong cùng thư mục
// Nội dung: "Generated at: <timestamp hiện tại>"
// Dùng path.join(__dirname, "output.txt") để tạo đường dẫn
const outputPath = path.join(__dirname, "output.txt");
const timestamp = new Date().toISOString();
const fileContent = `Generated at: ${timestamp}`;
try {
  fs.writeFileSync(outputPath, fileContent, "utf8");
  
  console.log("Tạo file output.txt thành công!");
  console.log("Nội dung đã ghi:", fileContent);
} catch (error) {
  console.error("Đã xảy ra lỗi khi ghi file:", error.message);
}
// ============================================================
// Task 3: Dùng path module
// ============================================================

// TODO: Log ra các thông tin sau về file hiện tại:
// - Tên file: path.basename(__filename)
// - Extension: path.extname(__filename)
// - Thư mục chứa file: path.dirname(__filename)
// - Đường dẫn join ví dụ: path.join(__dirname, "..", "plan.md")

console.log("=== Path info ===");
// TODO: log các thông tin path
console.log("Tên file:", path.basename(__filename));
console.log("Extension:", path.extname(__filename));
console.log("Thư mục chứa file:", path.dirname(__filename));
console.log("Đường dẫn join ví dụ:", path.join(__dirname, "..", "plan.md"));


console.log("\n=== File operations ===");

// TODO: đọc file và tạo output.txt
try {
  // 1. Đọc file hiện tại và log số dòng (Từ Task 1)
  const content = fs.readFileSync(__filename, "utf8");
  const lineCount = content.split("\n").length;
  console.log(`- Đã đọc xong file hiện tại. Số dòng: ${lineCount}`);

  // 2. Tạo file output.txt chứa timestamp (Từ Task 2)
  const outputPath = path.join(__dirname, "output.txt");
  const timestamp = new Date().toISOString();
  fs.writeFileSync(outputPath, `Generated at: ${timestamp}`, "utf8");
  console.log("- Đã tạo file output.txt thành công!");

} catch (err) {
  console.error("Đã xảy ra lỗi trong quá trình xử lý file:", err.message);
}
//tesss
