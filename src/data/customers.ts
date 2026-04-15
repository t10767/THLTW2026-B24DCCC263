export interface Customer {
  id: number;
  name: string;
  phone: string;
  address: string;
}

export const initialCustomers: Customer[] = [
  {
    id: 1,
    name: 'Nguyễn Văn A',
    phone: '0912345678',
    address: '123 Nguyễn Huệ, Q1, TP.HCM',
  },
  {
    id: 2,
    name: 'Trần Thị B',
    phone: '0987654321',
    address: '456 Lê Lợi, Q3, TP.HCM',
  },
  {
    id: 3,
    name: 'Lê Văn C',
    phone: '0901234567',
    address: '789 Trần Hưng Đạo, Q5, TP.HCM',
  },
  {
    id: 4,
    name: 'Phạm Thị D',
    phone: '0933222110',
    address: '12A Phố Huế, Q1, TP.HCM',
  },
  {
    id: 5,
    name: 'Hoàng Văn E',
    phone: '0911222334',
    address: '34 Nguyễn Trãi, Q5, TP.HCM',
  },
  {
    id: 6,
    name: 'Đỗ Thị F',
    phone: '0903344556',
    address: '88 Lý Thường Kiệt, Q10, TP.HCM',
  },
  {
    id: 7,
    name: 'Vũ Minh G',
    phone: '0922111009',
    address: '25 Trần Phú, Q5, TP.HCM',
  },
];