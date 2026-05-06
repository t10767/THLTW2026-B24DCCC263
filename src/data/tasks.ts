export type TaskStatus = 'todo' | 'inProgress' | 'completed';
export type TaskPriority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  deadline: string; // YYYY-MM-DD
  tags: string[];
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
}

export const initialTasks: Task[] = [
  {
    id: 'TASK001',
    title: 'Thiết kế giao diện Dashboard',
    description: 'Thiết kế và triển khai giao diện Dashboard với các thẻ thống kê',
    status: 'completed',
    priority: 'high',
    deadline: '2026-05-10',
    tags: ['design', 'frontend'],
    createdAt: new Date(2026, 4, 1).toISOString(),
    updatedAt: new Date(2026, 4, 5).toISOString(),
  },
  {
    id: 'TASK002',
    title: 'Xây dựng Kanban Board',
    description: 'Tích hợp react-beautiful-dnd để kéo thả task',
    status: 'inProgress',
    priority: 'high',
    deadline: '2026-05-12',
    tags: ['development', 'feature'],
    createdAt: new Date(2026, 4, 2).toISOString(),
    updatedAt: new Date(2026, 4, 6).toISOString(),
  },
  {
    id: 'TASK003',
    title: 'Tạo trang danh sách task',
    description: 'Hiển thị task dưới dạng Table, hỗ trợ lọc, tìm kiếm, sắp xếp',
    status: 'todo',
    priority: 'medium',
    deadline: '2026-05-15',
    tags: ['development', 'feature'],
    createdAt: new Date(2026, 4, 3).toISOString(),
    updatedAt: new Date(2026, 4, 3).toISOString(),
  },
  {
    id: 'TASK004',
    title: 'Thêm/chỉnh sửa task',
    description: 'Tạo form để thêm và chỉnh sửa thông tin task',
    status: 'todo',
    priority: 'medium',
    deadline: '2026-05-14',
    tags: ['development', 'form'],
    createdAt: new Date(2026, 4, 3).toISOString(),
    updatedAt: new Date(2026, 4, 3).toISOString(),
  },
  {
    id: 'TASK005',
    title: 'Tìm hiểu localStorage',
    description: 'Tìm hiểu cách sử dụng localStorage để lưu dữ liệu',
    status: 'completed',
    priority: 'low',
    deadline: '2026-05-08',
    tags: ['learning'],
    createdAt: new Date(2026, 4, 1).toISOString(),
    updatedAt: new Date(2026, 4, 2).toISOString(),
  },
  {
    id: 'TASK006',
    title: 'Testing và debugging',
    description: 'Kiểm tra toàn bộ ứng dụng',
    status: 'todo',
    priority: 'high',
    deadline: '2026-05-05', // Quá hạn
    tags: ['testing'],
    createdAt: new Date(2026, 4, 4).toISOString(),
    updatedAt: new Date(2026, 4, 4).toISOString(),
  },
];
