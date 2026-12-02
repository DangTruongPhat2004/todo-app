# Todo App — ứng dụng ghi việc cần làm (JavaScript thuần)

Ứng dụng quản lý công việc (to-do list) đơn giản, viết bằng HTML, CSS và JavaScript thuần (không dùng framework).
Dữ liệu được lưu trong `localStorage` của trình duyệt nên tải lại trang vẫn không bị mất.

## Tính năng

- Thêm công việc mới (bỏ qua nếu ô nhập để trống)
- Đánh dấu công việc đã xong / chưa xong bằng checkbox (việc đã xong bị gạch ngang)
- Xóa công việc
- Xóa tất cả việc đã xong chỉ với một nút (nút chỉ hiện khi có ít nhất một việc đã xong)
- Lọc danh sách: **Tất cả**, **Đang làm**, **Đã xong**
- Đếm số việc chưa xong
- Tự động lưu vào `localStorage`
- Giao diện tối giản

## Cách chạy

Không cần cài đặt gì.

1. Tải hoặc clone repo về máy.
2. Mở file `index.html` bằng trình duyệt (Chrome, Edge, Firefox...): nhấp đúp vào file, hoặc kéo thả file vào cửa sổ trình duyệt.

Nếu dùng VS Code, có thể cài extension **Live Server**, chuột phải vào `index.html` → **Open with Live Server** để trang tự tải lại mỗi khi sửa code.

## Cấu trúc thư mục

```text
todo-app/
├── index.html   # giao diện
├── style.css    # định dạng
└── app.js       # logic: state, render, xử lý sự kiện, localStorage
```

## Demo

https://dangtruongphat2004.github.io/todo-app/
