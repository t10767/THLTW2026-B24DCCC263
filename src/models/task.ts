import { useState, useEffect } from 'react';
import { Task, TaskStatus, initialTasks } from '@/data/tasks';
import { loadData, saveData } from '@/utils/storage';

export default function useTaskModel() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const data = loadData<Task[]>('tasks');
    setTasks(data && data.length > 0 ? data : initialTasks);
  }, []);

  useEffect(() => {
    saveData('tasks', tasks);
  }, [tasks]);

  const addTask = (task: Task) => {
    if (tasks.some(t => t.id === task.id)) {
      throw new Error('Task ID đã tồn tại');
    }
    const newTask: Task = {
      ...task,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = (task: Task) => {
    const updatedTask: Task = {
      ...task,
      updatedAt: new Date().toISOString(),
    };
    setTasks(prev => prev.map(t => t.id === task.id ? updatedTask : t));
  };

  const deleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const updateTaskStatus = (taskId: string, status: TaskStatus) => {
    setTasks(prev =>
      prev.map(t => 
        t.id === taskId 
          ? { ...t, status, updatedAt: new Date().toISOString() }
          : t
      )
    );
  };

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter(t => t.status === status);
  };

  const getOverdueTasks = () => {
    const today = new Date().toISOString().split('T')[0];
    return tasks.filter(t => t.deadline < today && t.status !== 'completed');
  };

  const getStatistics = () => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    const overdue = getOverdueTasks().length;
    return { total, completed, overdue };
  };

  return {
    tasks,
    setTasks,
    addTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    getTasksByStatus,
    getOverdueTasks,
    getStatistics,
  };
}
