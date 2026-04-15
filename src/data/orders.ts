
export type OrderStatus = 'Chờ xác nhận' | 'Đang giao' | 'Hoàn thành' | 'Hủy';

export interface OrderProduct {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  products: OrderProduct[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: string; // YYYY-MM-DD
}

export const initialOrders: Order[] = [
  {
    id: 'DH001',
    customerName: 'Nguyễn Văn A',
    phone: '0912345678',
    address: '123 Nguyễn Huệ, Q1, TP.HCM',
    products: [{ productId: 1, productName: 'Laptop Dell XPS 13', quantity: 1, price: 25000000 }],
    totalAmount: 25000000,
    status: 'Chờ xác nhận',
    createdAt: '2024-01-15',
  },
  {
    id: 'DH002',
    customerName: 'Trần Thị B',
    phone: '0987654321',
    address: '456 Lê Lợi, Q3, TP.HCM',
    products: [
      { productId: 3, productName: 'Samsung Galaxy S24', quantity: 1, price: 22000000 },
      { productId: 8, productName: 'Logitech MX Master 3', quantity: 1, price: 2500000 },
    ],
    totalAmount: 24500000,
    status: 'Đang giao',
    createdAt: '2024-02-10',
  },
  {
    id: 'DH003',
    customerName: 'Lê Văn C',
    phone: '0901234567',
    address: '789 Trần Hưng Đạo, Q5, TP.HCM',
    products: [
      { productId: 4, productName: 'iPad Air M2', quantity: 1, price: 18000000 },
      { productId: 8, productName: 'Logitech MX Master 3', quantity: 1, price: 2500000 },
    ],
    totalAmount: 20500000,
    status: 'Hoàn thành',
    createdAt: '2024-03-05',
  },
  {
    id: 'DH004',
    customerName: 'Phạm Thị D',
    phone: '0933222110',
    address: '12A Phố Huế, Q1, TP.HCM',
    products: [
      { productId: 2, productName: 'iPhone 15 Pro Max', quantity: 1, price: 30000000 },
      { productId: 9, productName: 'Sony WH-1000XM5', quantity: 2, price: 9000000 },
    ],
    totalAmount: 48000000,
    status: 'Chờ xác nhận',
    createdAt: '2024-03-20',
  },
  {
    id: 'DH005',
    customerName: 'Hoàng Văn E',
    phone: '0911222334',
    address: '34 Nguyễn Trãi, Q5, TP.HCM',
    products: [
      { productId: 5, productName: 'MacBook Air M3', quantity: 1, price: 28000000 },
      { productId: 8, productName: 'Logitech MX Master 3', quantity: 2, price: 2500000 },
    ],
    totalAmount: 33000000,
    status: 'Đang giao',
    createdAt: '2024-04-01',
  },
  {
    id: 'DH006',
    customerName: 'Đỗ Thị F',
    phone: '0903344556',
    address: '88 Lý Thường Kiệt, Q10, TP.HCM',
    products: [
      { productId: 3, productName: 'Samsung Galaxy S24', quantity: 1, price: 22000000 },
      { productId: 10, productName: 'Dell UltraSharp U2723QE', quantity: 1, price: 18000000 },
    ],
    totalAmount: 40000000,
    status: 'Hoàn thành',
    createdAt: '2024-04-10',
  },
  {
    id: 'DH007',
    customerName: 'Vũ Minh G',
    phone: '0922111009',
    address: '25 Trần Phú, Q5, TP.HCM',
    products: [
      { productId: 11, productName: 'Canon EOS R6', quantity: 1, price: 65000000 },
      { productId: 1, productName: 'Laptop Dell XPS 13', quantity: 1, price: 25000000 },
    ],
    totalAmount: 90000000,
    status: 'Chờ xác nhận',
    createdAt: '2024-04-12',
  },
];
