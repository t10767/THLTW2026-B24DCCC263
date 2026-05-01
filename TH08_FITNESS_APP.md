# Fitness & Health Tracking Application (TH08)

Ứng dụng theo dõi sức khỏe và thể dục toàn diện với các tính năng quản lý workout, chỉ số sức khỏe, mục tiêu và thư viện bài tập.

## 📋 Cấu trúc dự án

### Models & Types (`src/models/fitness.ts`)
- **WorkoutLog**: Lưu trữ thông tin buổi tập
- **HealthMetrics**: Ghi lại các chỉ số sức khỏe (cân nặng, chiều cao, BMI, nhịp tim, giờ ngủ)
- **Goal**: Quản lý mục tiêu cá nhân
- **Exercise**: Thư viện bài tập
- **DashboardMetrics**: Số liệu dashboard

### Data & Mock (`src/data/fitness.ts`)
Dữ liệu mẫu để khởi động ứng dụng:
- 10 buổi tập mẫu
- 10 chỉ số sức khỏe mẫu
- 4 mục tiêu mẫu
- 10 bài tập mẫu

### Hooks & Services (`src/hooks/useFitness.tsx`)
Các custom hooks quản lý state:
- `useFitnessWorkouts()`: Quản lý buổi tập
- `useFitnessMetrics()`: Quản lý chỉ số sức khỏe
- `useFitnessGoals()`: Quản lý mục tiêu
- `useFitnessExercises()`: Quản lý bài tập
- Các hàm utility: `useFitnessDashboard()`, `getWeeklyWorkoutStats()`, `getWeightHistory()`, `getRecentWorkouts()`

## 🎯 Các trang chính

### 1. Dashboard (Trang chủ)
**Đường dẫn**: `/th08/dashboard`

Hiển thị tổng quan toàn bộ tiến trình:

#### Metrics Cards (4 thẻ chỉ số)
- 🏋️ **Tổng buổi tập (tháng)**: Số lượng buổi tập hoàn thành trong tháng hiện tại
- 🔥 **Tổng calo đã đốt**: Tổng calo tiêu hao từ tất cả các buổi tập trong tháng
- 🔥 **Số ngày tập liên tiếp (streak)**: Số ngày liên tiếp hoàn thành buổi tập
- 📊 **Mục tiêu hoàn thành**: Phần trăm mục tiêu đã đạt được

#### Biểu đồ
- 📊 **Biểu đồ cột**: Số buổi tập theo từng tuần trong tháng
- 📈 **Biểu đồ đường**: Biến động cân nặng theo thời gian (12 dữ liệu gần nhất)

#### Timeline
- ⏱️ **5 buổi tập gần nhất**: Hiển thị dạng timeline với chi tiết loại tập, calo, thời gian

### 2. Nhật ký tập luyện
**Đường dẫn**: `/th08/workout-log`

Quản lý chi tiết các buổi tập:

#### Chức năng
- 🔍 **Tìm kiếm**: Theo tên bài tập hoặc ghi chú
- 🏷️ **Lọc**: Theo loại (Cardio, Strength, Yoga, HIIT, Other)
- 📅 **Lọc khoảng thời gian**: DatePicker range

#### Bảng dữ liệu (Columns)
| Cột | Mô tả |
|-----|-------|
| Ngày | Ngày thực hiện buổi tập |
| Loại bài tập | Tag hiển thị loại tập với màu khác nhau |
| Thời lượng (phút) | Số phút tập luyện |
| Calo đốt | Calo tiêu hao |
| Ghi chú | Ghi chú thêm về buổi tập |
| Trạng thái | Hoàn thành / Bỏ lỡ (Tag màu xanh/đỏ) |
| Hành động | Chỉnh sửa / Xóa |

#### Modal Form (Thêm/Sửa)
- Ngày tập (DatePicker)
- Loại bài tập (Select)
- Thời lượng (InputNumber)
- Calo (InputNumber)
- Ghi chú (TextArea)
- Trạng thái (Select)

#### Xóa
- Popconfirm xác nhận trước khi xóa

### 3. Nhật ký chỉ số sức khỏe
**Đường dẫn**: `/th08/health-metrics`

Theo dõi các chỉ số sức khỏe hàng ngày:

#### Bảng dữ liệu (Columns)
| Cột | Mô tả |
|-----|-------|
| Ngày | Ngày ghi lại |
| Cân nặng (kg) | Cân nặng hiện tại |
| Chiều cao (cm) | Chiều cao (cố định) |
| BMI | Tự động tính toán với Tag phân loại |
| Nhịp tim (bpm) | Nhịp tim lúc nghỉ |
| Giờ ngủ (h) | Số giờ ngủ trong ngày |
| Hành động | Chỉnh sửa / Xóa |

#### BMI Classification (Phân loại BMI)
```
Thiếu cân    < 18.5      🔵 Xanh dương
Bình thường  18.5–24.9   🟢 Xanh lá
Thừa cân     25–29.9     🟡 Vàng
Béo phì      ≥ 30        🔴 Đỏ
```

**Công thức BMI**: `BMI = Cân nặng (kg) / (Chiều cao (m))²`

#### Modal Form (Thêm/Sửa)
- Ngày (DatePicker)
- Cân nặng (InputNumber, step=0.1)
- Chiều cao (InputNumber)
- Nhịp tim (InputNumber)
- Giờ ngủ (InputNumber, 0-24)

### 4. Quản lý mục tiêu
**Đường dẫn**: `/th08/goal-management`

Thiết lập và theo dõi mục tiêu sức khỏe:

#### Card Layout
Mỗi card hiển thị:
- **Tên mục tiêu**
- **Loại**: Tag (Giảm cân / Tăng cơ / Cải thiện sức bền / Khác)
- **Giá trị mục tiêu**: VD: 5 kg
- **Giá trị hiện tại**: Có thể click để edit inline
- **Progress Bar**: Hiển thị % hoàn thành
- **Deadline**: Ngày kết thúc
- **Trạng thái**: Tag (Đang thực hiện / Đã đạt / Đã hủy)

#### Chức năng
- **Thêm mục tiêu**: Drawer Form từ bên phải
- **Cập nhật giá trị hiện tại**: Click trực tiếp trên card để inline edit
- **Xóa**: Popconfirm xác nhận
- **Lọc theo trạng thái**: Segmented (Tất cả / Đang thực hiện / Đã đạt / Đã hủy)

#### Drawer Form (Thêm/Sửa)
- Tên mục tiêu (Input)
- Loại (Select)
- Giá trị mục tiêu (InputNumber)
- Đơn vị (Input)
- Deadline (DatePicker)

### 5. Thư viện bài tập
**Đường dẫn**: `/th08/exercise-library`

Danh sách bài tập có sẵn với hướng dẫn chi tiết:

#### Card Grid (3 cột responsive)
Mỗi card hiển thị:
- **Tên bài tập** (clickable để xem chi tiết)
- **Nhóm cơ**: Tag
- **Mức độ khó**: Tag (Dễ / Trung bình / Khó)
- **Mô tả ngắn** (2 dòng, truncate)
- **Calo đốt/giờ**: Badge
- **Hành động**: Chỉnh sửa / Xóa

#### Chức năng
- 🔍 **Tìm kiếm**: Theo tên bài tập
- 🏷️ **Lọc theo nhóm cơ**: 
  - Chest (Ngực)
  - Back (Lưng)
  - Legs (Chân)
  - Shoulders (Vai)
  - Arms (Cánh tay)
  - Core (Co lõm)
  - Full Body (Toàn thân)
- 💪 **Lọc theo mức độ khó**: Dễ / Trung bình / Khó
- 📝 **Chi tiết**: Modal hiển thị hướng dẫn đầy đủ (white-space: pre-wrap)

#### Modal (Thêm/Sửa)
- Tên bài tập (Input)
- Nhóm cơ (Select)
- Mức độ khó (Select)
- Mô tả ngắn (TextArea)
- Calo/giờ (InputNumber)
- Hướng dẫn chi tiết (TextArea)

#### Chi tiết Modal
- Hiển thị tất cả thông tin chi tiết
- Hướng dẫn hiển thị có giữ nguyên định dạng (pre-wrap)

## 📦 Dữ liệu & Lưu trữ

Tất cả dữ liệu được lưu trữ local bằng localStorage:
- `fitness_workouts`: Buổi tập
- `fitness_metrics`: Chỉ số sức khỏe
- `fitness_goals`: Mục tiêu
- `fitness_exercises`: Bài tập

Dữ liệu sẽ tự động load từ localStorage khi app khởi động.

## 🎨 Styling

Mỗi page có file `.less` riêng:
- `dashboard.less`
- `workout-log.less`
- `health-metrics.less`
- `goal-management.less`
- `exercise-library.less`

## 🔄 Workflow

### Thêm dữ liệu
1. Click nút "Thêm" / "Thêm mục tiêu"
2. Điền form
3. Click "Thêm" / "Lưu"
4. Dữ liệu lưu vào state và localStorage

### Sửa dữ liệu
1. Click nút chỉnh sửa ✏️
2. Form tự động load dữ liệu cũ
3. Chỉnh sửa giá trị
4. Click "Cập nhật"

### Xóa dữ liệu
1. Click nút xóa 🗑️
2. Popconfirm yêu cầu xác nhận
3. Xác nhận để xóa

### Lọc & Tìm kiếm
- Input tìm kiếm: Real-time filter
- Select lọc: Real-time filter
- DatePicker range: Real-time filter

## 📱 Responsive Design

Tất cả pages đều responsive:
- Mobile (xs): Full width
- Tablet (sm): 2 cột / narrow layout
- Desktop (lg): Full layout / 3 cột

## 🚀 Chạy ứng dụng

```bash
# Khởi động dev server
npm run start:dev

# Truy cập
http://localhost:8000/th08
```

## 📊 Tính năng nổi bật

✅ Dashboard với charts (Recharts)
✅ BMI auto-calculation với phân loại màu
✅ Streak tracking (ngày tập liên tiếp)
✅ Progress bar cho mục tiêu
✅ Timeline view cho buổi tập gần nhất
✅ Inline editing cho giá trị hiện tại mục tiêu
✅ Local storage persistence
✅ Responsive design
✅ Ant Design components
✅ Vietnamese localization

## 📝 Ghi chú

- Tất cả dữ liệu mock được tạo với ngàyhinh 29/04/2026
- BMI được tự động tính khi thêm/sửa chỉ số sức khỏe
- Goal progress được tính theo công thức: `(current / target) * 100%`, capped at 100%
- Streak được tính từ hôm nay trở về quá khứ, dừng khi không tìm thấy buổi tập nào
