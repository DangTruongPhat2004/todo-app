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

App dùng **ES modules** (`<script type="module">`), nên **không chạy được khi nhấp đúp mở `index.html`** (đường dẫn `file://`). Trình duyệt chặn việc tải module từ `file://` vì lý do bảo mật (CORS), nên cần chạy qua một local server (`http://`).

1. Tải hoặc clone repo về máy.
2. Mở thư mục `todo-app` bằng VS Code.
3. Cài extension **Live Server**, chuột phải vào `index.html` → **Open with Live Server**.
4. Trình duyệt sẽ mở trang tại `http://127.0.0.1:5500/` và tự tải lại mỗi khi bạn sửa code.

Hoặc xem bản đã deploy ở mục [Demo](#demo).

## Cấu trúc thư mục

```text
todo-app/
├── index.html   # giao diện, nạp main.js dưới dạng module
├── style.css    # định dạng
├── main.js      # entry: giữ state (todos, filter) và gắn sự kiện
├── todos.js     # logic thuần (pure functions): thêm, xóa, đánh dấu xong, lọc
├── storage.js   # đọc/ghi localStorage
└── ui.js        # render danh sách ra DOM
```

## Demo

https://dangtruongphat2004.github.io/todo-app/
