let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];

let numberOfBooks;
do {
  numberOfBooks = parseInt(
    prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay? "),
  );
} while (isNaN(numberOfBooks) || numberOfBooks <= 0);

for (let i = 0; i < numberOfBooks; i++) {
  console.log(`\n--- Nhập thông tin sách thứ ${i + 1} ---`);

  let bookId;
  let isDuplicate;
  do {
    bookId = prompt(`Nhập mã sách thứ ${i + 1} (ví dụ: JS001, PYT002): `);

    if (!bookId || bookId.trim() === "") {
      alert("Mã sách không được để trống! Vui lòng nhập lại.");
      continue;
    }

    isDuplicate = false;
    for (let j = 0; j < booksId.length; j++) {
      if (booksId[j].toLowerCase() === bookId.trim().toLowerCase()) {
        isDuplicate = true;
        alert("Mã sách đã tồn tại! Vui lòng nhập mã khác.");
        break;
      }
    }
  } while (!bookId || bookId.trim() === "" || isDuplicate);

  let bookName;
  do {
    bookName = prompt(`Nhập tên sách thứ ${i + 1}: `);
    if (!bookName || bookName.trim() === "") {
      alert("Tên sách không được để trống! Vui lòng nhập lại.");
    }
  } while (!bookName || bookName.trim() === "");

  let category;
  do {
    category = prompt(
      `Nhập các thể loại sách thứ ${i + 1} (cách nhau bởi dấu phẩy, ví dụ: Lập trình,JavaScript,Web): `,
    );
    if (!category || category.trim() === "") {
      alert("Thể loại không được để trống! Vui lòng nhập lại.");
    }
  } while (!category || category.trim() === "");

  let quantity;
  do {
    quantity = parseInt(
      prompt(`Nhập số lượng tồn kho sách thứ ${i + 1} (>= 0): `),
    );
    if (isNaN(quantity) || quantity < 0) {
      alert("Số lượng tồn kho phải là số nguyên >= 0! Vui lòng nhập lại.");
    }
  } while (isNaN(quantity) || quantity < 0);

  booksId.push(bookId.trim());
  booksName.push(bookName.trim());
  booksCategory.push(category.trim());
  inventoryQuantity.push(quantity);
}

console.log("\n========== DANH SÁCH SÁCH ĐÃ NHẬP ==========");
for (let i = 0; i < booksId.length; i++) {
  console.log(
    `${i + 1}. Mã: ${booksId[i]} | Tên: ${booksName[i]} | Thể loại: ${booksCategory[i]} | Tồn kho: ${inventoryQuantity[i]}`,
  );
}

console.log("\n========== THỐNG KÊ ==========");

let programmingCount = 0;
for (let i = 0; i < booksCategory.length; i++) {
  if (booksCategory[i].toLowerCase().includes("lập trình")) {
    programmingCount++;
  }
}
console.log(
  `\na. Tổng số sách thuộc thể loại "Lập trình": ${programmingCount} cuốn`,
);

console.log(`\nb. Các mã sách thuộc cả hai thể loại "JavaScript" và "Web":`);
let jsAndWebBooks = [];
for (let i = 0; i < booksCategory.length; i++) {
  let categoryLower = booksCategory[i].toLowerCase();
  if (categoryLower.includes("javascript") && categoryLower.includes("web")) {
    jsAndWebBooks.push(booksId[i]);
  }
}

if (jsAndWebBooks.length === 0) {
  console.log("   Không có sách nào thuộc cả hai thể loại JavaScript và Web.");
} else {
  for (let i = 0; i < jsAndWebBooks.length; i++) {
    console.log(`   - ${jsAndWebBooks[i]}`);
  }
}

console.log(`\nc. Sách có số lượng tồn kho thấp nhất:`);
if (inventoryQuantity.length > 0) {
  let minIndex = 0;
  let minQuantity = inventoryQuantity[0];

  for (let i = 1; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] < minQuantity) {
      minQuantity = inventoryQuantity[i];
      minIndex = i;
    }
  }

  console.log(`   Mã sách: ${booksId[minIndex]}`);
  console.log(`   Tên sách: ${booksName[minIndex]}`);
  console.log(`   Thể loại: ${booksCategory[minIndex]}`);
  console.log(`   Số lượng tồn kho: ${inventoryQuantity[minIndex]}`);
} else {
  console.log("   Không có sách nào trong danh sách.");
}

let result = `===== KẾT QUẢ THỐNG KÊ =====\n\n`;
result += `a. Tổng số sách thuộc thể loại "Lập trình": ${programmingCount} cuốn\n\n`;
result += `b. Mã sách thuộc cả "JavaScript" và "Web": ${jsAndWebBooks.length > 0 ? jsAndWebBooks.join(", ") : "Không có"}\n\n`;
if (inventoryQuantity.length > 0) {
  let minIndex = 0;
  for (let i = 1; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] < inventoryQuantity[minIndex]) {
      minIndex = i;
    }
  }
  result += `c. Sách tồn kho thấp nhất:\n   - Mã: ${booksId[minIndex]}\n   - Tên: ${booksName[minIndex]}\n   - Số lượng: ${inventoryQuantity[minIndex]}`;
}
alert(result);
