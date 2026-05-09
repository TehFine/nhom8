# 🎓 NextAuth Token Refresh & RBAC Exercise

Dự án thực hành triển khai cơ chế **Tự động làm mới Token (Token Rotation)** và **Phân quyền người dùng (RBAC)** sử dụng NextAuth.js trong môi trường Next.js.

## 🚀 Tính Năng Chính

- **Xác thực Credentials**: Đăng nhập bằng tài khoản và mật khẩu.
- **Tự động Refresh Token**: Tự động phát hiện Access Token hết hạn và làm mới ngầm (Silent Refresh) thông qua Refresh Token mà không làm gián đoạn người dùng.
- **Phân quyền (RBAC)**: 
  - **Advisor**: Quyền truy cập đầy đủ vào Dashboard quản trị.
  - **Student**: Bị từ chối truy cập vào các vùng nhạy cảm.
- **Giao diện đa dạng**:
  - Trang Login phong cách **Premium Dark Mode** với hiệu ứng Glassmorphism.
  - Dashboard Advisor phong cách **Simple Light Mode**, tối ưu cho việc theo dõi log và dữ liệu JSON.

## 🛠️ Cài Đặt & Chạy

1. **Cài đặt dependencies:**
   ```bash
   npm install
   ```

2. **Chạy server phát triển:**
   ```bash
   npm run dev
   ```

3. **Truy cập ứng dụng:**
   Mở trình duyệt tại [http://localhost:3000](http://localhost:3000)

## 🔐 Tài Khoản Demo

| Username | Password | Role | Quyền hạn |
| :--- | :--- | :--- | :--- |
| **student** | `123456` | `ROLE_STUDENT` | Không có quyền vào Dashboard |
| **advisor** | `123456` | `ROLE_ADVISOR` | Toàn quyền Dashboard |

## 📝 Hướng Dẫn Demo Token Refresh

Để quan sát cơ chế tự động làm mới token, hãy làm theo các bước sau:

1. **Đăng nhập**: Sử dụng tài khoản `advisor`.
2. **Kiểm tra ban đầu**: Bấm nút **"Lấy danh sách lớp"**. Dữ liệu sẽ trả về thành công với Token hiện tại.
3. **Chờ đợi**: Quan sát mục **"Access Token hết hạn sau"**. Đợi đồng hồ đếm ngược về **0s** (mặc định đặt là 60 giây để dễ demo).
4. **Quan sát Log**: Mở **Developer Console (F12)**. Khi đồng hồ về 0, bạn sẽ thấy dòng chữ:
   `🔄 Token hết hạn, đang refresh...`
5. **Kiểm tra kết quả**: Bấm lại nút **"Lấy danh sách lớp"**. 
   - Dữ liệu vẫn được tải thành công.
   - Access Token trong phần kết quả JSON đã được cập nhật mới.
   - Đồng hồ đếm ngược quay lại mốc 60s.

## 📁 Cấu Trúc File Quan Trọng

- `pages/api/auth/[...nextauth].js`: Cấu hình chính của NextAuth, chứa logic refresh token trên Server-side.
- `pages/index.js`: Giao diện Dashboard và logic đếm ngược/gọi cập nhật session trên Client-side.
- `styles/globals.css`: Chứa toàn bộ hệ thống style cho cả hai phong cách Dark và Light Mode.

---
*Dự án được xây dựng phục vụ mục đích học tập và thực hành NextAuth.*
