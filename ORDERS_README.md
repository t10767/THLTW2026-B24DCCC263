# Hệ thống Quản lý Đơn hàng

## Tổng quan
Hệ thống quản lý đơn hàng cho cửa hàng với đầy đủ chức năng thêm, sửa, xóa, tìm kiếm và lọc đơn hàng.

## Chức năng chính

### 1. Hiển thị danh sách đơn hàng
- **Thông tin hiển thị**: Mã đơn hàng, Khách hàng, Ngày đặt hàng, Tổng tiền, Trạng thái
- **Tìm kiếm**: Theo mã đơn hàng hoặc tên khách hàng
- **Lọc**: Theo trạng thái đơn hàng (Chờ xác nhận, Đang giao, Hoàn thành, Hủy)
- **Sắp xếp**: Theo ngày đặt hàng hoặc tổng tiền (tăng/giảm dần)

### 2. Thêm & chỉnh sửa đơn hàng
- **Khách hàng**: Chọn từ danh sách có sẵn
- **Sản phẩm**: Chọn nhiều sản phẩm với số lượng
  - Tự động tính tổng tiền
  - Validation số lượng không vượt quá tồn kho
- **Trạng thái**: Chọn từ danh sách enum
- **Validation**:
  - Không để trống các trường bắt buộc
  - Không được trùng mã đơn hàng (tự động tạo mã DH001, DH002,...)

### 3. Hủy đơn hàng
- **Điều kiện**: Chỉ cho phép hủy đơn hàng ở trạng thái "Chờ xác nhận"
- **Cảnh báo**: Hiển thị popup xác nhận trước khi hủy

## Cách sử dụng

### Truy cập hệ thống
1. Khởi động server: `npm run start`
2. Truy cập: `http://localhost:8000/orders`

### Thêm đơn hàng mới
1. Nhấn nút "Thêm đơn hàng"
2. Chọn khách hàng từ dropdown
3. Thêm sản phẩm:
   - Nhấn "Thêm sản phẩm"
   - Chọn sản phẩm và nhập số lượng
   - Lặp lại để thêm nhiều sản phẩm
4. Kiểm tra tổng tiền tự động tính
5. Chọn trạng thái (mặc định: Chờ xác nhận)
6. Nhấn "OK" để lưu

### Chỉnh sửa đơn hàng
1. Nhấn nút "Sửa" trên hàng tương ứng
2. Thay đổi thông tin cần thiết
3. Nhấn "OK" để cập nhật

### Hủy đơn hàng
1. Nhấn nút "Hủy" trên đơn hàng trạng thái "Chờ xác nhận"
2. Xác nhận trong popup cảnh báo

### Tìm kiếm và lọc
- Sử dụng ô tìm kiếm để tìm theo mã hoặc tên khách hàng
- Sử dụng dropdown lọc trạng thái
- Sử dụng dropdown sắp xếp để thay đổi thứ tự

## Cấu trúc dữ liệu

### Order
```typescript
interface Order {
  id: string;              // Mã đơn hàng (DH001, DH002,...)
  customerName: string;    // Tên khách hàng
  phone: string;           // Số điện thoại
  address: string;         // Địa chỉ
  products: OrderProduct[]; // Danh sách sản phẩm
  totalAmount: number;     // Tổng tiền
  status: OrderStatus;     // Trạng thái
  createdAt: string;       // Ngày tạo (YYYY-MM-DD)
}
```

### OrderProduct
```typescript
interface OrderProduct {
  productId: number;       // ID sản phẩm
  productName: string;     // Tên sản phẩm
  quantity: number;        // Số lượng
  price: number;           // Đơn giá
}
```

### OrderStatus
```typescript
type OrderStatus = 'Chờ xác nhận' | 'Đang giao' | 'Hoàn thành' | 'Hủy';
```

## Lưu ý kỹ thuật
- Dữ liệu được lưu trong localStorage
- Tự động cập nhật tồn kho khi đơn hàng hoàn thành/hủy
- Validation đầy đủ phía client
- Responsive design với Ant Design</content>
<parameter name="filePath">c:\Users\Hp\baseltw\ORDERS_README.md