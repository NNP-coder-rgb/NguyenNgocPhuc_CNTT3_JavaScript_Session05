let booksId = [];
let booksName = [];
let bookStatus = [];

let n = 0;
while (n <= 0) {
  n = parseInt(
    prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay? "),
  );
}

for (let i = 0; i < n; i++) {
  console.log("\n--- Nhập sách thứ " + (i + 1) + " ---");

  let id = "";
  while (id === "") id = prompt("Nhập mã sách: ");

  let name = "";
  while (name === "") name = prompt("Nhập tên sách: ");

  let statusText = "";
  let statusChoice = "";
  while (statusChoice !== "1" && statusChoice !== "2" && statusChoice !== "3") {
    statusChoice = prompt(
      "Tình trạng (1: Hỏng nhẹ, 2: Hỏng nặng, 3: Cần sửa gấp): ",
    );
    if (statusChoice === "1") statusText = "Hỏng nhẹ";
    else if (statusChoice === "2") statusText = "Hỏng nặng";
    else if (statusChoice === "3") statusText = "Cần sửa gấp";
  }

  booksId[booksId.length] = id;
  booksName[booksName.length] = name;
  bookStatus[bookStatus.length] = statusText;
}

console.log("\n--- DANH SÁCH BAN ĐẦU ---");
for (let i = 0; i < booksId.length; i++) {
  console.log(
    "Mã: " +
      booksId[i] +
      " | Tên: " +
      booksName[i] +
      " | Tình trạng: " +
      bookStatus[i],
  );
}

let menuChoice = "";
while (menuChoice !== "0") {
  console.log("\n--- CHẾ ĐỘ CHỈNH SỬA ---");
  console.log("1: Sửa tình trạng");
  console.log("2: Loại bỏ (xóa) sách");
  console.log("0: Kết thúc và in báo cáo");
  menuChoice = prompt("Lựa chọn của bạn: ");

  if (menuChoice === "1") {
    let searchId = prompt("Nhập mã sách cần sửa: ");
    let foundIdx = -1;

    for (let i = 0; i < booksId.length; i++) {
      if (booksId[i] === searchId) {
        foundIdx = i;
        break;
      }
    }

    if (foundIdx !== -1) {
      let newStatus = "";
      while (!["1", "2", "3", "4", "5"].includes(newStatus)) {
        newStatus = prompt(
          "Tình trạng mới (1: Hỏng nhẹ, 2: Hỏng nặng, 3: Cần sửa gấp, 4: Đã sửa xong, 5: Loại bỏ): ",
        );
      }
      if (newStatus === "1") bookStatus[foundIdx] = "Hỏng nhẹ";
      else if (newStatus === "2") bookStatus[foundIdx] = "Hỏng nặng";
      else if (newStatus === "3") bookStatus[foundIdx] = "Cần sửa gấp";
      else if (newStatus === "4") bookStatus[foundIdx] = "Đã sửa xong";
      else if (newStatus === "5") bookStatus[foundIdx] = "Loại bỏ";
    } else {
      console.log("Không tìm thấy mã sách!");
    }
  } else if (menuChoice === "2") {
    let deleteId = prompt("Nhập mã sách cần xóa: ");
    let deleteIdx = -1;

    for (let i = 0; i < booksId.length; i++) {
      if (booksId[i] === deleteId) {
        deleteIdx = i;
        break;
      }
    }

    if (deleteIdx !== -1) {
      for (let i = deleteIdx; i < booksId.length - 1; i++) {
        booksId[i] = booksId[i + 1];
        booksName[i] = booksName[i + 1];
        bookStatus[i] = bookStatus[i + 1];
      }
      booksId.length = booksId.length - 1;
      booksName.length = booksName.length - 1;
      bookStatus.length = bookStatus.length - 1;
      console.log("Đã xóa sách thành công.");
    } else {
      console.log("Không tìm thấy mã sách!");
    }
  }

  if (menuChoice !== "0") {
    console.log("\nDANH SÁCH CẬP NHẬT:");
    for (let i = 0; i < booksId.length; i++) {
      console.log(
        "Mã: " +
          booksId[i] +
          " | Tên: " +
          booksName[i] +
          " | Tình trạng: " +
          bookStatus[i],
      );
    }
  }
}

let countDone = 0;
let countRemoved = 0;
for (let i = 0; i < bookStatus.length; i++) {
  if (bookStatus[i] === "Đã sửa xong") countDone++;
  if (bookStatus[i] === "Loại bỏ") countRemoved++;
}

console.log("\n================ BÁO CÁO CUỐI ================");
console.log("Tổng số sách hiện có: " + booksId.length);
console.log("Số sách đã sửa xong: " + countDone);
console.log("Số sách bị loại bỏ: " + countRemoved);
console.log("----------------------------------------------");
for (let i = 0; i < booksId.length; i++) {
  console.log(
    i + 1 + ". [" + booksId[i] + "] " + booksName[i] + " - " + bookStatus[i],
  );
}
