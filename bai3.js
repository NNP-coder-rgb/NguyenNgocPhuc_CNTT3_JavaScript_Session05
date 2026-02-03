let booksIdArray = [];
let booksNameArray = [];
let inventoryQuantityArray = [];

let bookCount = prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?");
let bookId;
let bookName;
let inventoryQuantity;
let count = 0;
console.log("Danh sách cần xem xét bổ sung " + "(" + bookCount + "Loại)");

for (let i = 0; i < bookCount; i++) {
  bookId = prompt("Nhập vào mã sách: ");
  bookName = prompt("Nhập vào tên sách: ");
  inventoryQuantity = prompt("Nhập vào số lượng sách còn tồn kho: ");
  booksIdArray.push(bookId);
  booksNameArray.push(bookName);
  inventoryQuantityArray.push(inventoryQuantity);
  console.log(
    `${i}. Mã: ${booksIdArray[i + 1]} - Tên: ${booksNameArray[i]} - Còn: ${inventoryQuantityArray[i]} Bản`,
  );
}
if (inventoryQuantity <= 5 && inventoryQuantity > 0) {
  count++;
}
console.log("số lượng sách có tồn kho ≤ 5 bản " + count + " loại");
if (inventoryQuantity === 0) {
  console.log("Các mã sách đã hết hàng: ", bookId);
}
