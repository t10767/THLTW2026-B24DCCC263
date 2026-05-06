# 📚 TH09 - Quick Reference Guide

## 🚀 Quick Start

```bash
# Start development server
npm run start:dev

# Build for production
npm run build

# Serve production build
npm run serve
```

Access at: `http://localhost:8000/th09`

## 📁 Project Structure Quick Map

```
TH09/
├── Data           → src/data/tasks.ts
├── Logic          → src/models/task.ts
├── Views
│   ├── Dashboard  → src/pages/TH09/Dashboard.tsx
│   ├── Kanban     → src/pages/TH09/components/KanbanBoard.tsx
│   └── TaskList   → src/pages/TH09/components/TaskList.tsx
└── Forms          → src/pages/TH09/components/TaskForm.tsx
```

## 🎯 Main Files Reference

### `src/data/tasks.ts`
- Define Task interface
- Define TaskStatus and TaskPriority types
- Export initialTasks sample data

### `src/models/task.ts`
- Export default hook `useTaskModel()`
- Handle useState, useEffect
- Provide methods: addTask, updateTask, deleteTask, updateTaskStatus, etc.

### `src/pages/TH09/index.tsx`
- Main container with Tabs
- Import: Dashboard, KanbanBoard, TaskList
- Use: useModel('task')

### `src/pages/TH09/Dashboard.tsx`
- Display 4 statistic cards
- Show progress bar
- Show status summary

### `src/pages/TH09/components/TaskForm.tsx`
- Form with fields: title, description, priority, status, deadline, tags
- Used in modal dialog
- Validate required fields

### `src/pages/TH09/components/KanbanBoard.tsx`
- DragDropContext wrapper
- 3 Droppable columns (todo, inProgress, completed)
- Draggable task cards
- Edit/Delete buttons per task
- "Create Task" button

### `src/pages/TH09/components/TaskList.tsx`
- Ant Design Table component
- Columns: title, description, status, priority, deadline, tags, actions
- Filters: status, priority, deadline
- Search: by name or description
- Sort: by name or deadline

## 🔧 Key Technologies

| Tool | Usage |
|------|-------|
| `react-beautiful-dnd` | Drag & drop in Kanban |
| `dayjs` | Date formatting & parsing |
| `antd` | UI components (Card, Table, Form, Modal, etc.) |
| `localStorage` | Client-side data persistence |
| `UmiJS` | Framework & routing |

## 🎨 Styling

All styles use **Less** format:
- Colors: Use Ant Design palette
- Responsive: Mobile-first (< 768px is mobile)
- Classes: Follow BEM naming (e.g., `.kanbanContainer`, `.column`, `.taskCard`)

## 📋 Task Object Structure

```typescript
interface Task {
  id: string;                           // Unique ID
  title: string;                        // Task name
  description: string;                  // Details
  status: 'todo' | 'inProgress' | 'completed';
  priority: 'high' | 'medium' | 'low';
  deadline: string;                     // YYYY-MM-DD
  tags: string[];                       // Array of tags
  createdAt: string;                    // ISO timestamp
  updatedAt: string;                    // ISO timestamp
}
```

## 🎮 User Interactions

### Dashboard
- **View**: Just display stats
- **Navigate**: Click other tabs

### Kanban Board
- **Drag**: Click & drag task card to another column
- **Edit**: Click ✏️ icon
- **Delete**: Click 🗑️ icon
- **Create**: Click "Tạo Task" button

### Task List
- **Search**: Type in search box
- **Filter**: Click filter dropdowns
- **Sort**: Click column headers
- **Edit**: Click ✏️ icon in actions column
- **Delete**: Click 🗑️ icon in actions column

### Task Form
- **Fill**: Enter task details
- **Add tags**: Type tag name + press Enter or click "Thêm"
- **Submit**: Click "Tạo Task" or "Cập nhật"
- **Cancel**: Click "Hủy" button

## 💾 Data Flow

```
localStorage
     ↓
useTaskModel hook (src/models/task.ts)
     ↓
Component state (useState)
     ↓
UI display (Dashboard, Kanban, TaskList)
     ↓
User interaction (edit, delete, drag)
     ↓
Update state
     ↓
Save to localStorage (useEffect)
```

## 🔍 Using useModel Hook

In any component:

```typescript
import { useModel } from 'umi';
import { Task } from '@/data/tasks';

const MyComponent: React.FC = () => {
  const { 
    tasks, 
    addTask, 
    updateTask, 
    deleteTask,
    getStatistics 
  } = useModel('task');
  
  // Use methods and data...
};
```

## 🎯 Component Props

### TaskForm
```typescript
interface TaskFormProps {
  task?: Task;           // For editing (undefined for create)
  onClose?: () => void;  // Callback when form closes
}
```

### Dashboard
- No props needed
- Uses useModel('task') internally

### KanbanBoard
- No props needed
- Uses useModel('task') and useState internally

### TaskList
- No props needed
- Uses useModel('task') and useState internally

## 📊 Color Scheme

### Priority Colors
- High: `#ff4d4f` (Red)
- Medium: `#faad14` (Orange)
- Low: `#1890ff` (Blue)

### Status Colors
- To Do: `#1890ff` (Blue)
- In Progress: `#faad14` (Orange)
- Completed: `#52c41a` (Green)

### Danger: `#f5222d` (Red)

## 📱 Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🐛 Common Patterns

### Add new task programmatically
```typescript
const { addTask } = useModel('task');

const newTask: Task = {
  id: `TASK${Date.now()}`,
  title: 'New Task',
  description: '',
  status: 'todo',
  priority: 'medium',
  deadline: '2026-05-20',
  tags: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

addTask(newTask);
```

### Filter tasks by status
```typescript
const { getTasksByStatus } = useModel('task');
const todoTasks = getTasksByStatus('todo');
```

### Get statistics
```typescript
const { getStatistics } = useModel('task');
const { total, completed, overdue } = getStatistics();
```

## ⚙️ Configuration Files

### `config/routes.ts`
Added route:
```typescript
{
  path: '/th09',
  name: 'Quản lý công việc Kanban',
  icon: 'project',
  component: '@/pages/TH09/index',
}
```

### `package.json`
Already has all required dependencies:
- react-beautiful-dnd ✓
- dayjs ✓
- antd ✓
- All peer dependencies ✓

## 🚨 Important Notes

1. **localStorage**: Data only persists on current domain and browser
2. **Dates**: Always use YYYY-MM-DD format for deadlines
3. **IDs**: Task ID must be unique (typically use timestamp)
4. **Tags**: No duplicate tags in single task
5. **Status**: Only 3 valid values: todo, inProgress, completed
6. **Priority**: Only 3 valid values: high, medium, low

## 🔐 localStorage Details

- **Key**: 'tasks'
- **Value**: JSON stringified array of Task objects
- **Access**: `localStorage.getItem('tasks')`
- **Clear**: Clear browser cache or DevTools → Application → localStorage

## 📞 Troubleshooting Quick Links

- Issue with styles? → Check `.less` files syntax
- Issue with drag & drop? → Verify react-beautiful-dnd DOM structure
- Issue with data? → Check browser console & localStorage
- Issue with form? → Check validation rules in TaskForm.tsx
- Issue with routing? → Verify config/routes.ts entry

## 📖 Related Files

- Full Docs: `TH09_TASK_MANAGEMENT.md`
- Setup Guide: `TH09_SETUP_GUIDE.md`
- Test Checklist: `TH09_TEST_CHECKLIST.md`

---

**Happy coding! 🎉**
