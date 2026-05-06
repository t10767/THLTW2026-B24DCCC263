# TH09 - Ứng dụng Quản lý Công việc Kanban

## Giới thiệu

TH09 là một ứng dụng web xây dựng trên React và Ant Design, giúp người dùng quản lý danh sách công việc theo mô hình Kanban Board với các tính năng quản lý, theo dõi và phân tích công việc.

## Tính năng chính

### 1. 📊 Dashboard
- Hiển thị thống kê tổng quát:
  - Tổng số task
  - Số task đang làm
  - Số task hoàn thành
  - Số task quá hạn
- Biểu đồ tiến độ hoàn thành
- Thống kê trạng thái công việc

### 2. 🎯 Kanban Board
- Hiển thị task theo 3 cột:
  - **Cần làm**: Các task chưa bắt đầu
  - **Đang làm**: Các task đang thực hiện
  - **Hoàn thành**: Các task hoàn thành
- Tính năng **kéo thả (Drag & Drop)** task giữa các cột bằng thư viện `react-beautiful-dnd`
- Xem nhanh thông tin task (tiêu đề, mô tả, ưu tiên, deadline, tag)
- Nút chỉnh sửa và xóa task nhanh

### 3. 📋 Danh sách Task
- Hiển thị toàn bộ task dạng Table:
  - Tên task
  - Mô tả
  - Trạng thái
  - Mức độ ưu tiên
  - Deadline
  - Tag
- **Tính năng lọc**:
  - Lọc theo trạng thái (Cần làm, Đang làm, Hoàn thành)
  - Lọc theo mức độ ưu tiên (Cao, Trung bình, Thấp)
  - Lọc theo Deadline (chọn ngày)
- **Tính năng tìm kiếm**: Tìm kiếm theo tên hoặc mô tả task
- **Tính năng sắp xếp**:
  - Sắp xếp theo tên task
  - Sắp xếp theo deadline
- **Thống kê chân trang**: Hiển thị tổng số task, số hoàn thành, số đang làm

### 4. ➕ Thêm/Chỉnh sửa Task
Form modal popup gồm các thông tin:
- **Tên task** (bắt buộc)
- **Mô tả** (tùy chọn)
- **Mức độ ưu tiên** (Cao / Trung bình / Thấp)
- **Trạng thái** (Cần làm / Đang làm / Hoàn thành)
- **Deadline** (bắt buộc, định dạng YYYY-MM-DD)
- **Tag** (tùy chọn, thêm nhiều tag)

### 5. 💾 Lưu trữ dữ liệu
- Dữ liệu được lưu tự động vào **localStorage** của trình duyệt
- Tự động load dữ liệu khi refresh trang
- Dữ liệu tồn tại trên máy người dùng

## Cấu trúc dự án

```
src/
├── data/
│   └── tasks.ts                    # Dữ liệu mẫu task
├── models/
│   └── task.ts                     # Hook model quản lý state task
├── pages/
│   └── TH09/
│       ├── index.tsx               # Trang chính (tab container)
│       ├── index.less              # Style tab container
│       ├── Dashboard.tsx           # Trang Dashboard
│       ├── Dashboard.less          # Style Dashboard
│       └── components/
│           ├── TaskForm.tsx        # Form thêm/chỉnh sửa task
│           ├── KanbanBoard.tsx     # Kanban Board page
│           ├── KanbanBoard.less    # Style Kanban Board
│           ├── TaskList.tsx        # Task List page
│           └── TaskList.less       # Style Task List
└── utils/
    └── storage.ts                  # Utility localStorage
```

## Các công nghệ sử dụng

- **React 17**: UI library
- **TypeScript**: Type-safe JavaScript
- **Ant Design 4**: UI component library
- **react-beautiful-dnd**: Drag & Drop library
- **dayjs**: Date manipulation library
- **Less**: CSS preprocessor
- **UmiJS**: React framework

## Cách sử dụng

### 1. Truy cập ứng dụng
- Vào menu chính → chọn "Quản lý công việc Kanban" hoặc truy cập `/th09`

### 2. Tạo task mới
- Bấm nút "Tạo Task" trên bất kỳ trang nào
- Điền các thông tin trong form
- Bấm "Tạo Task" để lưu

### 3. Chỉnh sửa task
- Bấm nút biểu tượng bút chỉ (✎) trên task
- Chỉnh sửa thông tin
- Bấm "Cập nhật" để lưu

### 4. Xóa task
- Bấm nút biểu tượng xóa (🗑) trên task
- Xác nhận xóa trong hộp thoại

### 5. Kéo thả task (Kanban Board)
- Nhấp vào task và kéo sang cột khác
- Task sẽ tự động chuyển trạng thái

### 6. Lọc task (Danh sách Task)
- Sử dụng các ô lọc trên cùng
- Kết quả sẽ tự động cập nhật

## Mô tả chi tiết Task

### Task Object
```typescript
{
  id: string;                    // ID duy nhất
  title: string;                 // Tên task
  description: string;           // Mô tả chi tiết
  status: 'todo' | 'inProgress' | 'completed';  // Trạng thái
  priority: 'high' | 'medium' | 'low';          // Ưu tiên
  deadline: string;              // Deadline (YYYY-MM-DD)
  tags: string[];                // Mảng tag
  createdAt: string;             // Thời gian tạo (ISO)
  updatedAt: string;             // Thời gian cập nhật (ISO)
}
```

## Hook Model (`useTaskModel`)

### Các hàm chính:
- `tasks`: Mảng chứa toàn bộ task
- `setTasks()`: Cập nhật toàn bộ mảng task
- `addTask(task)`: Thêm task mới
- `updateTask(task)`: Cập nhật task hiện có
- `deleteTask(taskId)`: Xóa task
- `updateTaskStatus(taskId, status)`: Thay đổi trạng thái task
- `getTasksByStatus(status)`: Lấy danh sách task theo trạng thái
- `getOverdueTasks()`: Lấy danh sách task quá hạn
- `getStatistics()`: Lấy thống kê (total, completed, overdue)

## Dữ liệu mẫu

Ứng dụng có 6 task mẫu để giới thiệu tính năng:

1. **Thiết kế giao diện Dashboard** - Hoàn thành
2. **Xây dựng Kanban Board** - Đang làm
3. **Tạo trang danh sách task** - Cần làm
4. **Thêm/chỉnh sửa task** - Cần làm
5. **Tìm hiểu localStorage** - Hoàn thành
6. **Testing và debugging** - Cần làm (Quá hạn)

## Chú ý quan trọng

⚠️ **Dữ liệu được lưu trong localStorage:**
- Dữ liệu chỉ lưu trên máy cục bộ của người dùng
- Xóa cache hoặc dữ liệu trình duyệt sẽ mất hết dữ liệu
- Các trình duyệt khác nhau có localStorage riêng

## Phát triển thêm trong tương lai

Có thể mở rộng ứng dụng với:
- 🔐 Authentication & Authorization
- ☁️ Sync với server backend
- 👥 Collaboration (chia sẻ task với nhóm)
- 📧 Notifications (thông báo deadline)
- 📱 Mobile responsive improvements
- 🎨 Themes (giao diện tối/sáng)
- 📊 Advanced analytics & reports
- ⏰ Time tracking
- 🏷️ Categories/Projects
- 🔗 Dependencies between tasks

## Hỗ trợ

Nếu gặp vấn đề:
1. Kiểm tra console (F12) để xem lỗi
2. Clear browser cache nếu gặp lỗi hiển thị
3. Đảm bảo JavaScript được bật trong trình duyệt
