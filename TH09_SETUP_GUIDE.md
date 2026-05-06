# 🚀 TH09 - Hướng dẫn cài đặt và chạy ứng dụng

## 📋 Mục lục
1. [Kiểm tra files đã tạo](#kiểm-tra-files-đã-tạo)
2. [Cấu trúc thư mục](#cấu-trúc-thư-mục)
3. [Chạy ứng dụng](#chạy-ứng-dụng)
4. [Truy cập ứng dụng](#truy-cập-ứng-dụng)
5. [Troubleshooting](#troubleshooting)

## ✅ Kiểm tra files đã tạo

Tất cả các file sau đây đã được tạo:

### Data Layer
```
src/data/
└── tasks.ts              # Task data models và dữ liệu mẫu
```

### Model Layer
```
src/models/
└── task.ts               # Hook model quản lý state task
```

### Page & Component Layer
```
src/pages/TH09/
├── index.tsx             # Trang chính (tab container)
├── index.less            # Style tab container
├── Dashboard.tsx         # Dashboard trang
├── Dashboard.less        # Style Dashboard
└── components/
    ├── TaskForm.tsx      # Form thêm/chỉnh sửa task
    ├── KanbanBoard.tsx   # Kanban Board component
    ├── KanbanBoard.less  # Style Kanban Board
    ├── TaskList.tsx      # Task List component
    └── TaskList.less     # Style Task List
```

### Route Configuration
```
config/
└── routes.ts             # ✅ Đã thêm route /th09
```

## 🗂️ Cấu trúc thư mục

```
baseltw/
├── src/
│   ├── data/
│   │   ├── customers.ts
│   │   ├── orders.ts
│   │   ├── products.ts
│   │   └── tasks.ts                  # 🆕 NEW
│   ├── models/
│   │   ├── order.ts
│   │   ├── product.ts
│   │   └── task.ts                   # 🆕 NEW
│   ├── pages/
│   │   ├── Orders/
│   │   ├── TH08/
│   │   └── TH09/                     # 🆕 NEW FOLDER
│   │       ├── index.tsx             # 🆕 NEW
│   │       ├── index.less            # 🆕 NEW
│   │       ├── Dashboard.tsx         # 🆕 NEW
│   │       ├── Dashboard.less        # 🆕 NEW
│   │       └── components/
│   │           ├── TaskForm.tsx      # 🆕 NEW
│   │           ├── KanbanBoard.tsx   # 🆕 NEW
│   │           ├── KanbanBoard.less  # 🆕 NEW
│   │           ├── TaskList.tsx      # 🆕 NEW
│   │           └── TaskList.less     # 🆕 NEW
│   └── utils/
│       └── storage.ts                # Được sử dụng để localStorage
├── config/
│   └── routes.ts                     # ✅ Đã cập nhật route
├── package.json                      # ✅ Tất cả dependencies đã có
└── TH09_TASK_MANAGEMENT.md           # 📖 Documentation
```

## 🔧 Chạy ứng dụng

### 1. Bắt đầu development server
```bash
npm run start:dev
```

Server sẽ khởi động trên: `http://localhost:8000`

### 2. Tạo production build
```bash
npm run build
```

## 🌐 Truy cập ứng dụng

### Bằng menu
1. Sau khi server chạy, truy cập `http://localhost:8000`
2. Tìm menu "Quản lý công việc Kanban" ở sidebar
3. Hoặc truy cập trực tiếp: `http://localhost:8000/th09`

### Các tab có sẵn
- **Dashboard** 📊: Xem thống kê tổng quát
- **Kanban Board** 🎯: Quản lý task bằng drag-and-drop
- **Danh sách Task** 📋: Xem toàn bộ task dưới dạng bảng

## 🐛 Troubleshooting

### Issue: Trang không load
**Giải pháp:**
1. Clear browser cache (Ctrl+Shift+Delete)
2. Reload trang (Ctrl+F5)
3. Kiểm tra browser console (F12) để xem lỗi

### Issue: Task không lưu
**Giải pháp:**
1. Kiểm tra localStorage đã bật trong trình duyệt
2. Xem console để tìm lỗi
3. Thử xóa dữ liệu trong DevTools → Application → localStorage

### Issue: Styles không hiển thị đúng
**Giải pháp:**
1. Clear cache CSS trong DevTools
2. Restart dev server: Ctrl+C → npm run start:dev

### Issue: Form không submit
**Giải pháp:**
1. Kiểm tra deadline field (bắt buộc)
2. Kiểm tra task name field (bắt buộc)
3. Xem console để tìm lỗi validation

## 📊 Tính năng chính

### Dashboard
- ✅ Thống kê task (Tổng, Đang làm, Hoàn thành, Quá hạn)
- ✅ Biểu đồ tiến độ
- ✅ Tóm tắt trạng thái

### Kanban Board
- ✅ 3 cột (Cần làm, Đang làm, Hoàn thành)
- ✅ Drag & Drop task giữa các cột
- ✅ Xem nhanh task info
- ✅ Edit/Delete task
- ✅ Tạo task mới

### Task List
- ✅ Hiển thị dạng Table
- ✅ Tìm kiếm theo tên/mô tả
- ✅ Lọc theo trạng thái
- ✅ Lọc theo priority
- ✅ Lọc theo deadline
- ✅ Sắp xếp cột

### Task Form
- ✅ Tên task
- ✅ Mô tả
- ✅ Mức độ ưu tiên
- ✅ Trạng thái
- ✅ Deadline
- ✅ Tags

### Data Persistence
- ✅ Tự động lưu vào localStorage
- ✅ Tự động load khi refresh

## 🎨 Công nghệ sử dụng

| Công nghệ | Phiên bản | Mục đích |
|-----------|----------|---------|
| React | 17.0.0 | UI framework |
| TypeScript | 4.2.2 | Type safety |
| Ant Design | 4.24.15 | UI components |
| react-beautiful-dnd | 13.1.0 | Drag & Drop |
| dayjs | 1.11.19 | Date handling |
| Less | - | CSS preprocessing |
| UmiJS | 3.5.0 | Framework |

## 📱 Responsive Design

Ứng dụng được thiết kế responsive cho:
- ✅ Desktop (1920px+)
- ✅ Tablet (768px - 1919px)
- ✅ Mobile (< 768px)

## 🔒 Data Storage

Dữ liệu được lưu trong **localStorage** của trình duyệt:
- **Key**: `tasks`
- **Vị trí**: `http://localhost:8000` → Developer Tools → Application → localStorage

⚠️ **Lưu ý**: Xóa browsing data sẽ xóa toàn bộ dữ liệu!

## ✨ Các tính năng nâng cao

Các tính năng có thể phát triển tiếp:
- [ ] Sync với server backend
- [ ] Multi-user collaboration
- [ ] Real-time notifications
- [ ] Advanced analytics
- [ ] Export to CSV/PDF
- [ ] Dark mode
- [ ] Multiple projects
- [ ] Team management

## 📖 Tài liệu

Tài liệu chi tiết: [TH09_TASK_MANAGEMENT.md](../TH09_TASK_MANAGEMENT.md)

## 🆘 Liên hệ support

Nếu gặp vấn đề:
1. Kiểm tra console (F12 → Console tab)
2. Xem Network tab để kiểm tra requests
3. Kiểm tra localStorage (F12 → Application → localStorage)
4. Thử clear cache và reload

---

**✅ Tất cả files đã được tạo thành công!**

Hãy chạy `npm run start:dev` để bắt đầu phát triển! 🚀
