// Bài toán: Xử lý chuỗi tên học viên
// 1. Chuyển chuỗi thành mảng `students`
// 2. Đảo ngược thứ tự phần tử (kiểm tra xem có làm thay đổi mảng gốc không)
// 3. Kiểm tra sự tồn tại của tên 'Lan' trong mảng
// 4. In ra vị trí (index) đầu tiên của tên trong mảng

const str = "Nam, Lan, Hùng, Nam";

// 1. Chuyển thành mảng students
const students = str.split(",").map(s => s.trim());
console.log("students:", students);

// 2. Đảo ngược thứ tự bằng phương thức phù hợp
// Phương thức `reverse()` được dùng để đảo mảng — LƯU Ý: `reverse()` thay đổi mảng gốc.
students.reverse();
console.log("students sau khi reverse():", students);
console.log("Phương thức reverse() có làm thay đổi mảng gốc: Có");

// 3. Kiểm tra tên 'Lan' có tồn tại không
const nameToCheck = "Lan";
if (students.includes(nameToCheck)) {
  console.log("Lan tồn tại trong mảng");
} else {
  console.log("Lan không tồn tại trong mảng");
}

// 4. Tìm và in vị trí (index) đầu tiên của tên trong mảng
const firstIndex = students.indexOf(nameToCheck);
console.log("Vị trí (index) đầu tiên của", nameToCheck, "là:", firstIndex);

// Ví dụ chạy (kết quả mong đợi):
// students: [ 'Nam', 'Lan', 'Hùng', 'Nam' ]
// students sau khi reverse(): [ 'Nam', 'Hùng', 'Lan', 'Nam' ]
// Phương thức reverse() có làm thay đổi mảng gốc: Có
// Lan tồn tại trong mảng
// Vị trí (index) đầu tiên của Lan là: 2
