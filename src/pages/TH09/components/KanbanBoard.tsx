import React, { useState } from 'react';
import { Card, Tag, Button, Modal, Space, Tooltip, Empty } from 'antd';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import { Task, TaskStatus } from '@/data/tasks';
import TaskForm from './TaskForm';
import styles from './KanbanBoard.less';

const KanbanBoard: React.FC = () => {
  const { tasks, updateTaskStatus, deleteTask } = useModel('task');
  const [visible, setVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

  const columns: { key: TaskStatus; title: string; color: string }[] = [
    { key: 'todo', title: 'Cần làm', color: '#1890ff' },
    { key: 'inProgress', title: 'Đang làm', color: '#faad14' },
    { key: 'completed', title: 'Hoàn thành', color: '#52c41a' },
  ];

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter(t => t.status === status);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return '#ff4d4f';
      case 'medium':
        return '#faad14';
      case 'low':
        return '#1890ff';
      default:
        return '#d9d9d9';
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

  const handleDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination) {
      return;
    }

    if (source.droppableId === destination.droppableId) {
      return;
    }

    updateTaskStatus(draggableId, destination.droppableId as TaskStatus);
  };

  const handleDeleteTask = (taskId: string) => {
    Modal.confirm({
      title: 'Xóa task',
      content: 'Bạn có chắc chắn muốn xóa task này?',
      okText: 'Xóa',
      cancelText: 'Hủy',
      okButtonProps: { danger: true },
      onOk() {
        deleteTask(taskId);
      },
    });
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setVisible(true);
  };

  const handleCreateTask = () => {
    setEditingTask(undefined);
    setVisible(true);
  };

  const handleCloseForm = () => {
    setVisible(false);
    setEditingTask(undefined);
  };

  return (
    <div className={styles.kanbanContainer}>
      <div className={styles.header}>
        <h1>Kanban Board</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreateTask}>
          Tạo Task
        </Button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className={styles.boardContainer}>
          {columns.map(column => {
            const columnTasks = getTasksByStatus(column.key);
            return (
              <Droppable key={column.key} droppableId={column.key}>
                {(provided, snapshot) => (
                  <div
                    className={styles.column}
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    style={{
                      backgroundColor: snapshot.isDraggingOver ? '#f5f5f5' : '#fafafa',
                    }}
                  >
                    <div className={styles.columnHeader}>
                      <h3 style={{ color: column.color }}>
                        {column.title}
                      </h3>
                      <span className={styles.taskCount}>{columnTasks.length}</span>
                    </div>

                    <div className={styles.taskList}>
                      {columnTasks.length === 0 ? (
                        <Empty description="Không có task" />
                      ) : (
                        columnTasks.map((task, index) => (
                          <Draggable key={task.id} draggableId={task.id} index={index}>
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={styles.taskCard}
                                style={{
                                  backgroundColor: snapshot.isDragging ? '#fff7e6' : '#fff',
                                  ...provided.draggableProps.style,
                                }}
                              >
                                <Card
                                  hoverable
                                  size="small"
                                  style={{ marginBottom: 0 }}
                                  bodyStyle={{ padding: '12px' }}
                                >
                                  <div className={styles.taskCardContent}>
                                    <div className={styles.taskTitle}>{task.title}</div>
                                    <p className={styles.taskDescription}>
                                      {task.description}
                                    </p>

                                    <div className={styles.taskMeta}>
                                      <Tag color={getPriorityColor(task.priority)}>
                                        {getPriorityLabel(task.priority)}
                                      </Tag>
                                      <span className={styles.deadline}>
                                        {task.deadline}
                                      </span>
                                    </div>

                                    {task.tags.length > 0 && (
                                      <div className={styles.tags}>
                                        {task.tags.map(tag => (
                                          <Tag key={tag} color="blue" style={{ fontSize: '11px' }}>
                                            {tag}
                                          </Tag>
                                        ))}
                                      </div>
                                    )}

                                    <div className={styles.actions}>
                                      <Tooltip title="Chỉnh sửa">
                                        <Button
                                          type="text"
                                          size="small"
                                          icon={<EditOutlined />}
                                          onClick={() => handleEditTask(task)}
                                        />
                                      </Tooltip>
                                      <Tooltip title="Xóa">
                                        <Button
                                          type="text"
                                          size="small"
                                          danger
                                          icon={<DeleteOutlined />}
                                          onClick={() => handleDeleteTask(task.id)}
                                        />
                                      </Tooltip>
                                    </div>
                                  </div>
                                </Card>
                              </div>
                            )}
                          </Draggable>
                        ))
                      )}
                      {provided.placeholder}
                    </div>
                  </div>
                )}
              </Droppable>
            );
          })}
        </div>
      </DragDropContext>

      <Modal
        title={editingTask ? 'Chỉnh sửa Task' : 'Tạo Task Mới'}
        visible={visible}
        footer={null}
        onCancel={handleCloseForm}
        destroyOnClose
      >
        <TaskForm task={editingTask} onClose={handleCloseForm} />
      </Modal>
    </div>
  );
};

export default KanbanBoard;
