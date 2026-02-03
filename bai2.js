let listBook = [];
let bookLate = prompt("Hôm nay có bao nhiêu cuốn sách trả muộn?");

let bookName;
for (let i = 0; i < bookLate; i++) {
  bookName = prompt("Nhập vào tên sách");
  listBook.push(bookName);
}

console.log("Tổng số sách bị trả muộn là: ", bookLate);
console.log("Danh sách sách trả muộn là:");

for (let i = 0; i < bookLate; i++) {
  console.log(`${i}-${listBook[i]}`);
}

let count = 0;
for (let i = 0; i < bookLate; i++) {
  if (listBook[i].length >= 20) {
    count++;
  }
}

console.log("Số lượng sách có tên dài hơn 20 ký tự: ", count);
