import React, { useState, useMemo } from 'react';
import {
  Table,
  Button,
  Modal,
  Tag,
  Space,
  Input,
  Select,
  Tooltip,
  DatePicker,
  message,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { useModel } from 'umi';
import { Task, TaskStatus, TaskPriority } from '@/data/tasks';
import TaskForm from './TaskForm';
import styles from './TaskList.less';

const TaskList: React.FC = () => {
  const { tasks, deleteTask } = useModel('task');

  const [visible, setVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();

  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<TaskStatus | null>(null);
  const [priorityFilter, setPriorityFilter] =
    useState<TaskPriority | null>(null);
  const [deadlineFilter, setDeadlineFilter] = useState<string | null>(null);

  // Filter tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchSearch =
        task.title.toLowerCase().includes(searchText.toLowerCase()) ||
        task.description.toLowerCase().includes(searchText.toLowerCase());

      const matchStatus =
        !statusFilter || task.status === statusFilter;

      const matchPriority =
        !priorityFilter || task.priority === priorityFilter;

      const matchDeadline =
        !deadlineFilter || task.deadline === deadlineFilter;

      return (
        matchSearch &&
        matchStatus &&
        matchPriority &&
        matchDeadline
      );
    });
  }, [
    tasks,
    searchText,
    statusFilter,
    priorityFilter,
    deadlineFilter,
  ]);

  // Priority
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'red';
      case 'medium':
        return 'orange';
      case 'low':
        return 'blue';
      default:
        return 'default';
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'Cao';
      case 'medium':
        return 'Trung bình';
      case 'low':
        return 'Thấp';
      default:
        return priority;
    }
  };

  // Status
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'todo':
        return 'blue';
      case 'inProgress':
        return 'orange';
      case 'completed':
        return 'green';
      default:
        return 'default';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'todo':
        return 'Cần làm';
      case 'inProgress':
        return 'Đang làm';
      case 'completed':
        return 'Hoàn thành';
      default:
        return status;
    }
  };

  // Delete
  const handleDeleteTask = (taskId: string) => {
    Modal.confirm({
      title: 'Xóa task',
      content: 'Bạn có chắc chắn muốn xóa task này?',
      okText: 'Xóa',
      cancelText: 'Hủy',
      okButtonProps: { danger: true },

      onOk() {
        deleteTask(taskId);
        message.success('Xóa task thành công');
      },
    });
  };

  // Edit
  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setVisible(true);
  };

  // Create
  const handleCreateTask = () => {
    setEditingTask(undefined);
    setVisible(true);
  };

  // Close form
  const handleCloseForm = () => {
    setVisible(false);
    setEditingTask(undefined);
  };

  // Table columns
  const columns = useMemo(
    () => [
      {
        title: 'Tên Task',
        dataIndex: 'title',
        key: 'title',
        width: 180,

        sorter: (a: Task, b: Task) =>
          a.title.localeCompare(b.title),

        render: (text: string, record: Task) => (
          <Tooltip title={record.description}>
            <span className={styles.taskTitle}>
              {text}
            </span>
          </Tooltip>
        ),
      },

      {
        title: 'Mô tả',
        dataIndex: 'description',
        key: 'description',
        width: 250,
        ellipsis: true,

        render: (text: string) => (
          <Tooltip title={text}>
            <div className={styles.descriptionCell}>
              {text || '-'}
            </div>
          </Tooltip>
        ),
      },

      {
        title: 'Trạng thái',
        dataIndex: 'status',
        key: 'status',
        width: 130,

        filters: [
          { text: 'Cần làm', value: 'todo' },
          { text: 'Đang làm', value: 'inProgress' },
          { text: 'Hoàn thành', value: 'completed' },
        ],

        onFilter: (value: any, record: Task) =>
          record.status === value,

        render: (status: TaskStatus) => (
          <Tag color={getStatusColor(status)}>
            {getStatusLabel(status)}
          </Tag>
        ),
      },

      {
        title: 'Mức độ ưu tiên',
        dataIndex: 'priority',
        key: 'priority',
        width: 150,

        filters: [
          { text: 'Cao', value: 'high' },
          { text: 'Trung bình', value: 'medium' },
          { text: 'Thấp', value: 'low' },
        ],

        onFilter: (value: any, record: Task) =>
          record.priority === value,

        render: (priority: TaskPriority) => (
          <Tag color={getPriorityColor(priority)}>
            {getPriorityLabel(priority)}
          </Tag>
        ),
      },

      {
        title: 'Deadline',
        dataIndex: 'deadline',
        key: 'deadline',
        width: 130,

        sorter: (a: Task, b: Task) =>
          a.deadline.localeCompare(b.deadline),

        render: (deadline: string) => {
          const isOverdue =
            deadline <
            new Date().toISOString().split('T')[0];

          return (
            <span
              style={{
                color: isOverdue
                  ? '#ff4d4f'
                  : 'inherit',
                fontWeight: isOverdue ? 500 : 400,
              }}
            >
              {deadline}
            </span>
          );
        },
      },

      {
        title: 'Tag',
        dataIndex: 'tags',
        key: 'tags',
        width: 180,

        render: (tags: string[]) => (
          <>
            {tags.map((tag) => (
              <Tag
                color="blue"
                key={tag}
                style={{ marginBottom: 4 }}
              >
                {tag}
              </Tag>
            ))}
          </>
        ),
      },

      {
        title: 'Hành động',
        key: 'actions',
        width: 120,
        fixed: 'right' as const,

        render: (_: any, record: Task) => (
          <Space size="small">
            <Tooltip title="Chỉnh sửa">
              <Button
                type="text"
                size="small"
                icon={<EditOutlined />}
                onClick={() =>
                  handleEditTask(record)
                }
              />
            </Tooltip>

            <Tooltip title="Xóa">
              <Button
                type="text"
                size="small"
                danger
                icon={<DeleteOutlined />}
                onClick={() =>
                  handleDeleteTask(record.id)
                }
              />
            </Tooltip>
          </Space>
        ),
      },
    ],
    []
  );

  return (
    <div className={styles.taskListContainer}>
      {/* Header */}
      <div className={styles.header}>
        <h1>Danh sách Task</h1>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleCreateTask}
        >
          Tạo Task
        </Button>
      </div>

      {/* Filters */}
      <div className={styles.filters}>
        <Input
          placeholder="Tìm kiếm theo tên hoặc mô tả..."
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) =>
            setSearchText(e.target.value)
          }
          style={{ width: 220 }}
        />

        <Select
          placeholder="Trạng thái"
          allowClear
          style={{ width: 160 }}
          options={[
            {
              label: 'Cần làm',
              value: 'todo',
            },
            {
              label: 'Đang làm',
              value: 'inProgress',
            },
            {
              label: 'Hoàn thành',
              value: 'completed',
            },
          ]}
          onChange={(value) =>
            setStatusFilter(value)
          }
        />

        <Select
          placeholder="Mức độ ưu tiên"
          allowClear
          style={{ width: 180 }}
          options={[
            {
              label: 'Cao',
              value: 'high',
            },
            {
              label: 'Trung bình',
              value: 'medium',
            },
            {
              label: 'Thấp',
              value: 'low',
            },
          ]}
          onChange={(value) =>
            setPriorityFilter(value)
          }
        />

        <DatePicker
          placeholder="Lọc theo deadline"
          format="YYYY-MM-DD"
          style={{ width: 180 }}
          onChange={(date) =>
            setDeadlineFilter(
              date
                ? date.format('YYYY-MM-DD')
                : null
            )
          }
        />
      </div>

      {/* Table */}
      <Table
        columns={columns}
        dataSource={filteredTasks}
        rowKey="id"
        pagination={{ pageSize: 10 }}
        scroll={{ x: 1200 }}
        locale={{
          emptyText: 'Chưa có task nào',
        }}
        summary={() => (
          <Table.Summary fixed="bottom">
            <Table.Summary.Row>
              <Table.Summary.Cell
                index={0}
                colSpan={7}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent:
                      'space-between',
                    paddingRight: 16,
                  }}
                >
                  <span>
                    Tổng cộng:{' '}
                    <strong>
                      {filteredTasks.length}
                    </strong>{' '}
                    task
                  </span>

                  <span>
                    Hoàn thành:{' '}
                    <strong>
                      {
                        filteredTasks.filter(
                          (t) =>
                            t.status ===
                            'completed'
                        ).length
                      }
                    </strong>

                    {' / '}

                    Đang làm:{' '}
                    <strong>
                      {
                        filteredTasks.filter(
                          (t) =>
                            t.status ===
                            'inProgress'
                        ).length
                      }
                    </strong>
                  </span>
                </div>
              </Table.Summary.Cell>
            </Table.Summary.Row>
          </Table.Summary>
        )}
      />

      {/* Modal */}
      <Modal
        title={
          editingTask
            ? 'Chỉnh sửa Task'
            : 'Tạo Task Mới'
        }
        open={visible}
        footer={null}
        onCancel={handleCloseForm}
        destroyOnClose
      >
        <TaskForm
          task={editingTask}
          onClose={handleCloseForm}
        />
      </Modal>
    </div>
  );
};

export default TaskList;