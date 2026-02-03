let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];

let choice;

do {
  choice = +prompt(`
    --- THƯ VIỆN KHOA HỌC ---
        1. Xem danh sách
        2. Nhập sách mới
        3. Mượn sách (Xóa)
        4. Sửa tên sách
        5. Sắp xếp kệ
        0. Thoát
    `);

  switch (choice) {
    case 1:
      alert("danh sách sách hiển thị trong console(F12)");
      console.log("Số lượng sách có trong thư viện là: ", books.length);

      for (let i = 0; i < books.length; i++) {
        console.log(`${i + 1}-${books[i]}`);
      }
      break;
    case 2:
      let newBook = prompt("Mợi bạn nhập vào tên cuối sách muốn thêm: ");
      books.push(newBook);
      alert("Đã thêm thành công!");
      console.log("Danh sách sách sau khi thêm: ");
      for (let i = 0; i < books.length; i++) {
        console.log(`${i + 1}-${books[i]}`);
      }
      break;
    case 3:
      let borrowBook = prompt("Nhập vào tên cuốn sách bạn muốn mượn: ");

      const resultSearch = books.includes(borrowBook);
      if (resultSearch === false) {
        alert("Không có sách này trong kho");
      } else {
        const index = books.indexOf(borrowBook);
        books.splice(index, 1);
        alert("Đã cho mượn sách!", borrowBook);
      }
      console.log("Danh sách sách sau khi mượn là: \n", books.join("\n"));

      break;
    case 4:
      let bookNameUpdate = prompt("Nhập vào tên sách cần sửa");
      const resultSearchBookNameUpdate = books.includes(bookNameUpdate);
      if (resultSearchBookNameUpdate === false) {
        alert("Không tìm thấy sách");
      } else {
        let bookUpdate = prompt("Nhập vào tên sách mới:");
        const index = books.indexOf(bookNameUpdate);
        books[index] = bookUpdate;
        alert("Đã cập nhật sách thành công!", borrowBook);
      }
      console.log("Danh sách sau khi cập nhật tên là: \n", books.join("\n"));
      break;
    case 5:
      books.sort();
      break;
    case 0:
      alert("Đang đăng xuất... cảm ơn bạn đã sử dụng");
      break;
    default:
      alert("Lựa chọn không hợp lệ vui lòng nhập lại!");
  }
} while (choice !== 0);
