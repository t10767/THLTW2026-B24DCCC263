# 🧪 TH09 - Test Checklist

## ✅ Files Created Verification

### Data Layer
- [x] `src/data/tasks.ts`
  - [x] Task interface defined
  - [x] TaskStatus enum ('todo', 'inProgress', 'completed')
  - [x] TaskPriority enum ('high', 'medium', 'low')
  - [x] 6 sample tasks created

### Model Layer
- [x] `src/models/task.ts`
  - [x] useTaskModel hook exported as default
  - [x] useState and useEffect used correctly
  - [x] loadData and saveData from storage utility
  - [x] Methods: addTask, updateTask, deleteTask, updateTaskStatus, getTasksByStatus, getOverdueTasks, getStatistics

### Pages & Components
- [x] `src/pages/TH09/index.tsx` - Main container with tabs
- [x] `src/pages/TH09/index.less` - Container styles
- [x] `src/pages/TH09/Dashboard.tsx` - Dashboard page
- [x] `src/pages/TH09/Dashboard.less` - Dashboard styles
- [x] `src/pages/TH09/components/TaskForm.tsx` - Form component
- [x] `src/pages/TH09/components/KanbanBoard.tsx` - Kanban Board
- [x] `src/pages/TH09/components/KanbanBoard.less` - Kanban styles
- [x] `src/pages/TH09/components/TaskList.tsx` - Task List
- [x] `src/pages/TH09/components/TaskList.less` - Task List styles

### Route Configuration
- [x] `config/routes.ts` - Route added for /th09

### Documentation
- [x] `TH09_TASK_MANAGEMENT.md` - Full documentation
- [x] `TH09_SETUP_GUIDE.md` - Setup guide

## 🧪 Feature Testing Checklist

### Dashboard Tab
- [ ] Navigate to Dashboard tab
- [ ] Verify 4 statistic cards display:
  - [ ] Tổng số task
  - [ ] Đang làm
  - [ ] Hoàn thành
  - [ ] Quá hạn
- [ ] Verify progress bar shows correctly
- [ ] Verify status summary tags display

### Kanban Board Tab
- [ ] Navigate to Kanban Board tab
- [ ] Verify 3 columns display:
  - [ ] Cần làm (To Do)
  - [ ] Đang làm (In Progress)
  - [ ] Hoàn thành (Completed)
- [ ] Verify 6 sample tasks load
- [ ] Verify task count in each column
- [ ] Test drag & drop:
  - [ ] Drag task from To Do to In Progress
  - [ ] Verify status updates
  - [ ] Verify task persists in localStorage
- [ ] Test Edit button:
  - [ ] Click edit icon on a task
  - [ ] Modal opens with form
  - [ ] Form populated with task data
  - [ ] Update task and save
  - [ ] Verify changes reflected
- [ ] Test Delete button:
  - [ ] Click delete icon
  - [ ] Confirm modal appears
  - [ ] Confirm delete
  - [ ] Verify task removed
- [ ] Test Create Task button:
  - [ ] Click "Tạo Task" button
  - [ ] Modal opens with empty form
  - [ ] Form fields editable
  - [ ] Can add tags
  - [ ] Can submit form

### Task List Tab
- [ ] Navigate to Task List tab
- [ ] Verify table displays with columns:
  - [ ] Tên Task
  - [ ] Mô tả
  - [ ] Trạng thái
  - [ ] Mức độ ưu tiên
  - [ ] Deadline
  - [ ] Tag
  - [ ] Hành động
- [ ] Verify all 6 tasks load in table
- [ ] Test Search functionality:
  - [ ] Search by task name
  - [ ] Search by description
  - [ ] Verify results filter correctly
- [ ] Test Status filter:
  - [ ] Filter by each status
  - [ ] Verify only matching tasks show
  - [ ] Clear filter
- [ ] Test Priority filter:
  - [ ] Filter by each priority
  - [ ] Verify only matching tasks show
  - [ ] Clear filter
- [ ] Test Deadline filter:
  - [ ] Select a deadline date
  - [ ] Verify tasks with that deadline show
  - [ ] Clear filter
- [ ] Test Sorting:
  - [ ] Sort by task name (A-Z, Z-A)
  - [ ] Sort by deadline (ascending, descending)
- [ ] Test Table summary footer:
  - [ ] Verify total task count
  - [ ] Verify completed task count
  - [ ] Verify in-progress task count
- [ ] Test Edit/Delete buttons in table

### Task Form
- [ ] Test required fields:
  - [ ] Submit without task name - should fail
  - [ ] Submit without deadline - should fail
- [ ] Test form fields:
  - [ ] Task name input
  - [ ] Description textarea
  - [ ] Priority select (High, Medium, Low)
  - [ ] Status select (To Do, In Progress, Completed)
  - [ ] Deadline date picker (YYYY-MM-DD format)
  - [ ] Tags input and add button
- [ ] Test tag functionality:
  - [ ] Add single tag
  - [ ] Add multiple tags
  - [ ] Remove tag
  - [ ] Try duplicate tag (should not add)
- [ ] Test form submission:
  - [ ] Create new task - verify added to all views
  - [ ] Update existing task - verify changes
  - [ ] Cancel form - verify modal closes

### Data Persistence
- [ ] Create a new task
- [ ] Refresh page (F5)
- [ ] Verify task still exists
- [ ] Modify a task
- [ ] Refresh page
- [ ] Verify changes persisted
- [ ] Delete a task
- [ ] Refresh page
- [ ] Verify task is deleted
- [ ] Open DevTools → Application → localStorage
- [ ] Verify 'tasks' key exists with JSON data

### Responsive Design
- [ ] Test on different screen sizes:
  - [ ] Desktop (1920px+)
  - [ ] Tablet (768px - 1024px)
  - [ ] Mobile (375px - 667px)
- [ ] Verify layout adjusts:
  - [ ] Kanban board stacks to single column on mobile
  - [ ] Table becomes scrollable on mobile
  - [ ] Form fields stack properly

### Browser Compatibility
- [ ] Test in Chrome
- [ ] Test in Firefox
- [ ] Test in Edge
- [ ] Verify no console errors

## 🐛 Common Issues to Test

- [ ] Overdue tasks highlighted in red in Task List
- [ ] Drag & drop disabled for completed tasks (if applicable)
- [ ] Form validation errors show correctly
- [ ] Modal closes on form submit
- [ ] Edit form pre-fills with existing data
- [ ] Delete confirmation shows before removal
- [ ] Stats update when task status changes

## 📊 Sample Data Verification

Verify these 6 sample tasks are loaded:

1. **Thiết kế giao diện Dashboard**
   - Status: ✅ Completed
   - Priority: High (Red)
   - Deadline: 2026-05-10
   - Tags: design, frontend

2. **Xây dựng Kanban Board**
   - Status: 🟡 In Progress
   - Priority: High (Red)
   - Deadline: 2026-05-12
   - Tags: development, feature

3. **Tạo trang danh sách task**
   - Status: ⬜ To Do
   - Priority: Medium (Orange)
   - Deadline: 2026-05-15
   - Tags: development, feature

4. **Thêm/chỉnh sửa task**
   - Status: ⬜ To Do
   - Priority: Medium (Orange)
   - Deadline: 2026-05-14
   - Tags: development, form

5. **Tìm hiểu localStorage**
   - Status: ✅ Completed
   - Priority: Low (Blue)
   - Deadline: 2026-05-08
   - Tags: learning

6. **Testing và debugging**
   - Status: ⬜ To Do
   - Priority: High (Red)
   - Deadline: 2026-05-05 (OVERDUE - should show in red)
   - Tags: testing

## 🎯 Expected Statistics

After loading sample data:
- Total tasks: 6
- Completed: 2
- In Progress: 1
- To Do: 3
- Overdue: 1 (Testing và debugging)
- Completion percentage: 33.3%

---

## 📝 Notes

- All timestamps use ISO format
- Dates use YYYY-MM-DD format
- Priority colors: High=Red, Medium=Orange, Low=Blue
- Status colors: To Do=Blue, In Progress=Orange, Completed=Green
- localStorage key: 'tasks'
