const arr = [];

let bookCount = prompt("Bạn muốn trả bao nhiêu cuốn sách?(Số nguyên dương) ");

let bookName;
for (let i = 0; i < bookCount; i++) {
  bookName = prompt("Hãy Nhập tên sách");
  arr.push(bookName);
}

console.log("Tổng số sách được trả là:" + bookCount);
console.log("Danh sách sách đã trả: ");

for (let i = 0; i < bookCount; i++) {
  console.log(`${i + 1}. ${arr[i]}`);
}
