import React, { useState, useEffect } from 'react';
import { Form, Input, Select, DatePicker, Button, Space, Tag } from 'antd';
import { useModel } from 'umi';
import { Task, TaskPriority, TaskStatus } from '@/data/tasks';
import dayjs from 'dayjs';

interface TaskFormProps {
  task?: Task;
  onClose?: () => void;
}

const priorityOptions = [
  { label: 'Cao', value: 'high' as TaskPriority },
  { label: 'Trung bình', value: 'medium' as TaskPriority },
  { label: 'Thấp', value: 'low' as TaskPriority },
];

const statusOptions = [
  { label: 'Cần làm', value: 'todo' as TaskStatus },
  { label: 'Đang làm', value: 'inProgress' as TaskStatus },
  { label: 'Hoàn thành', value: 'completed' as TaskStatus },
];

const TaskForm: React.FC<TaskFormProps> = ({ task, onClose }) => {
  const [form] = Form.useForm();
  const { addTask, updateTask } = useModel('task');
  const [tags, setTags] = useState<string[]>(task?.tags || []);
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (task) {
      form.setFieldsValue({
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: task.status,
        deadline: dayjs(task.deadline),
      });
      setTags(task.tags);
    } else {
      form.resetFields();
    }
  }, [task, form]);

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (removedTag: string) => {
    setTags(tags.filter(t => t !== removedTag));
  };

  const handleSubmit = async (values: any) => {
    try {
      const taskData: Task = {
        id: task?.id || `TASK${Date.now()}`,
        title: values.title,
        description: values.description || '',
        priority: values.priority || 'medium',
        status: values.status || 'todo',
        deadline: values.deadline.format('YYYY-MM-DD'),
        tags,
        createdAt: task?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      if (task) {
        updateTask(taskData);
      } else {
        addTask(taskData);
      }

      form.resetFields();
      setTags([]);
      setTagInput('');
      onClose?.();
    } catch (error: any) {
      console.error('Lỗi:', error.message);
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      autoComplete="off"
    >
      <Form.Item
        label="Tên task"
        name="title"
        rules={[{ required: true, message: 'Vui lòng nhập tên task' }]}
      >
        <Input placeholder="Nhập tên task" />
      </Form.Item>

      <Form.Item
        label="Mô tả"
        name="description"
      >
        <Input.TextArea 
          rows={3} 
          placeholder="Nhập mô tả task"
        />
      </Form.Item>

      <Form.Item
        label="Mức độ ưu tiên"
        name="priority"
      >
        <Select options={priorityOptions} placeholder="Chọn mức độ ưu tiên" />
      </Form.Item>

      <Form.Item
        label="Trạng thái"
        name="status"
      >
        <Select options={statusOptions} placeholder="Chọn trạng thái" />
      </Form.Item>

      <Form.Item
        label="Deadline"
        name="deadline"
        rules={[{ required: true, message: 'Vui lòng chọn ngày deadline' }]}
      >
        <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
      </Form.Item>

      <Form.Item label="Tag">
        <Space.Compact style={{ width: '100%' }}>
          <Input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onPressEnter={handleAddTag}
            placeholder="Nhập tag và nhấn Enter"
          />
          <Button onClick={handleAddTag} type="primary">
            Thêm
          </Button>
        </Space.Compact>
        <div style={{ marginTop: 8 }}>
          {tags.map(tag => (
            <Tag 
              key={tag} 
              closable 
              onClose={() => handleRemoveTag(tag)}
              style={{ marginBottom: 4 }}
            >
              {tag}
            </Tag>
          ))}
        </div>
      </Form.Item>

      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit">
            {task ? 'Cập nhật' : 'Tạo'} Task
          </Button>
          <Button onClick={onClose}>Hủy</Button>
        </Space>
      </Form.Item>
    </Form>
  );
};

export default TaskForm;
