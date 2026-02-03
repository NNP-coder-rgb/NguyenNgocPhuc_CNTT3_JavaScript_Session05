let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];

let numberOfReaders;
do {
  numberOfReaders = parseInt(
    prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn? "),
  );
} while (isNaN(numberOfReaders) || numberOfReaders <= 0);

for (let i = 0; i < numberOfReaders; i++) {
  console.log(`\n--- Nhập thông tin bạn đọc thứ ${i + 1} ---`);

  let cardId;
  let isDuplicate;
  do {
    cardId = prompt(`Nhập mã thẻ bạn đọc thứ ${i + 1} (ví dụ: TV001, TV002): `);

    if (!cardId || cardId.trim() === "") {
      alert("Mã thẻ không được để trống! Vui lòng nhập lại.");
      continue;
    }

    isDuplicate = false;
    for (let j = 0; j < readerCardIds.length; j++) {
      if (readerCardIds[j].toLowerCase() === cardId.trim().toLowerCase()) {
        isDuplicate = true;
        alert("Mã thẻ đã tồn tại! Vui lòng nhập mã khác.");
        break;
      }
    }
  } while (!cardId || cardId.trim() === "" || isDuplicate);

  let readerName;
  do {
    readerName = prompt(`Nhập tên bạn đọc thứ ${i + 1}: `);
    if (!readerName || readerName.trim() === "") {
      alert("Tên bạn đọc không được để trống! Vui lòng nhập lại.");
    }
  } while (!readerName || readerName.trim() === "");

  let bookCodes;
  do {
    bookCodes = prompt(
      `Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy, ví dụ: JS001,PYT002,WEB003): `,
    );
    if (!bookCodes || bookCodes.trim() === "") {
      alert("Mã sách không được để trống! Vui lòng nhập lại.");
    }
  } while (!bookCodes || bookCodes.trim() === "");

  let days;
  do {
    days = parseInt(
      prompt(
        `Nhập số ngày quá hạn của bạn đọc thứ ${i + 1} (>= 0, nhập 0 nếu chưa quá hạn): `,
      ),
    );
    if (isNaN(days) || days < 0) {
      alert("Số ngày quá hạn phải là số nguyên >= 0! Vui lòng nhập lại.");
    }
  } while (isNaN(days) || days < 0);

  readerCardIds.push(cardId.trim());
  readerNames.push(readerName.trim());
  borrowedBookCodes.push(bookCodes.trim());
  overdueDays.push(days);
}

console.log(
  "\n========== DANH SÁCH BẠN ĐỌC QUÁ HẠN (Ngày 13/01/2026) ==========",
);
for (let i = 0; i < readerCardIds.length; i++) {
  console.log(
    `${i + 1}. Mã thẻ: ${readerCardIds[i]} | Tên: ${readerNames[i]} | Sách mượn: ${borrowedBookCodes[i]} | Quá hạn: ${overdueDays[i]} ngày`,
  );
}

console.log("\n========== THỐNG KÊ ==========");

let countOverdue10Days = 0;
for (let i = 0; i < overdueDays.length; i++) {
  if (overdueDays[i] >= 10) {
    countOverdue10Days++;
  }
}
console.log(
  `\na. Tổng số bạn đọc có quá hạn >= 10 ngày: ${countOverdue10Days} người`,
);

console.log(`\nb. Mã thẻ bạn đọc mượn cả sách "JS" và "PYT":`);
let readersWithJSAndPYT = [];

for (let i = 0; i < borrowedBookCodes.length; i++) {
  let books = borrowedBookCodes[i].split(",");

  let hasJS = false;
  let hasPYT = false;

  for (let j = 0; j < books.length; j++) {
    let bookCode = books[j].trim().toUpperCase();
    if (bookCode.startsWith("JS")) {
      hasJS = true;
    }
    if (bookCode.startsWith("PYT")) {
      hasPYT = true;
    }
  }

  if (hasJS && hasPYT) {
    readersWithJSAndPYT.push(readerCardIds[i]);
  }
}

if (readersWithJSAndPYT.length === 0) {
  console.log("   Không có bạn đọc nào mượn cả sách JS và PYT.");
} else {
  for (let i = 0; i < readersWithJSAndPYT.length; i++) {
    console.log(`   - ${readersWithJSAndPYT[i]}`);
  }
}

console.log(`\nc. Bạn đọc có số ngày quá hạn cao nhất:`);
if (overdueDays.length > 0) {
  let maxIndex = 0;
  let maxDays = overdueDays[0];

  for (let i = 1; i < overdueDays.length; i++) {
    if (overdueDays[i] > maxDays) {
      maxDays = overdueDays[i];
      maxIndex = i;
    }
  }

  console.log(`   Tên: ${readerNames[maxIndex]}`);
  console.log(`   Mã thẻ: ${readerCardIds[maxIndex]}`);
  console.log(`   Số ngày quá hạn: ${overdueDays[maxIndex]} ngày`);
} else {
  console.log("   Không có dữ liệu.");
}

console.log(`\nd. Cảnh báo tình hình:`);
let countOverdue7Days = 0;
for (let i = 0; i < overdueDays.length; i++) {
  if (overdueDays[i] >= 7) {
    countOverdue7Days++;
  }
}

let warningMessage = "";
if (countOverdue7Days === 0) {
  warningMessage = "Tình hình trả sách hôm nay khá tốt!";
} else if (countOverdue7Days >= 1 && countOverdue7Days <= 4) {
  warningMessage = "Cần gửi nhắc nhở cho một số bạn đọc!";
} else {
  warningMessage = "Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!";
}
console.log(`   ${warningMessage}`);
console.log(`   (Số người quá hạn >= 7 ngày: ${countOverdue7Days})`);

let result = `===== KẾT QUẢ THỐNG KÊ (Ngày 13/01/2026) =====\n\n`;
result += `a. Số bạn đọc quá hạn >= 10 ngày: ${countOverdue10Days} người\n\n`;
result += `b. Mã thẻ mượn cả sách "JS" và "PYT": ${readersWithJSAndPYT.length > 0 ? readersWithJSAndPYT.join(", ") : "Không có"}\n\n`;

if (overdueDays.length > 0) {
  let maxIndex = 0;
  for (let i = 1; i < overdueDays.length; i++) {
    if (overdueDays[i] > overdueDays[maxIndex]) {
      maxIndex = i;
    }
  }
  result += `c. Bạn đọc quá hạn cao nhất: ${readerNames[maxIndex]} (${overdueDays[maxIndex]} ngày)\n\n`;
}

result += `d. Cảnh báo: ${warningMessage}`;
alert(result);
