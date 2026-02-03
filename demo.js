// Cú pháp khai báo mảng
const numbers = [1, 2, 3, 4, 5, 6];
console.log("number: ", numbers);

// Các thông tin cơ bản của mảng
// 1. Cách lấy độ dài của mảng

console.log("Độ dài của mảng là: ", numbers.length);

// 2. Cách truy xuất phần tử trong mảng

console.log("Phần tử đầu tiên của mảng: ", numbers[0]);

// 4. Duyệt mảng

for (let i = 0; i < numbers.length; i++) {
  console.log("number: ", numbers[i]);
}

// Các thao tác làm việc với mảng
// 5.C: Create (Thêm phần tử vào mảng)
// 5.1 Thêm phàn tử vào cuối mảng
numbers.push(7);
console.log("numbers sau khi push: ", numbers);

// 5.2 Thêm phần tử vào đầu mảng
numbers.unshift(-1, 0);

// 5.3 Chèn phần tử vào một vị trí chỉ định
numbers.splice(1, 0, 100);
console.log("Mảng sau khi splice(chèn): ", numbers);

// 6. R: read Đọc mảng

// 7. U:(update) Cập nhật phần tử

numbers[1] = 200;

console.log("Mảng sau khi cập nhật là: ", numbers);

// 8. Xóa phần tử trong mảng
// 8.1. Xáo phần tử đầu mảng(shift)
const numberDeleteStart = numbers.shift();
console.log("Number sau khi shift: ", numbers);
console.log("Phần tử vừa xóa là: ", numberDeleteStart);

// Xóa phần tử ở cuối mảng
numbers.pop();
const numberDeleteOfEnd = numbers.pop();
console.log("Number sau khi pop: ", numbers);
console.log("Phần tử vừa xóa là: ", numberDeleteOfEnd);

// Xóa tại vị trí chỉ định

numbers.splice(1, 1);
console.log("Number sau khi xóa tại vị trí 1: ", numbers);

// 9. Tìm kiếm

const resultSearch = numbers.includes();
console.log("Giá trị: ", resultSearch);

// Nối mảng
const firstArray = [1, 2, 3, 4];
const secondArray = [5, 6, 7, 8];

const thirdArray = firstArray.concat(secondArray);

// Chuyển đổi từ chuỗi thành mảng
const fullName = "Nguyễn Văn Nam Khánh An Tâm";

const fullNameArray = fullName.split(" ");
console.log(
  "Chuỗi sau khi chuyển đổi: ",
  fullNameArray[fullNameArray.length - 1],
);

// chuyển đổi mảng thành chuỗi

const str = ["H", "e", "l", "l", "o"];

console.log(str.join(""));
