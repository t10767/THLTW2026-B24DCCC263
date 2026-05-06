import React, { useState } from 'react';
import { Tabs, Card } from 'antd';
import { DashboardOutlined, SwitcherOutlined, UnorderedListOutlined } from '@ant-design/icons';
import Dashboard from './Dashboard';
import KanbanBoardPage from './components/KanbanBoard';
import TaskListPage from './components/TaskList';
import styles from './index.less';

const TH09: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const items = [
    {
      key: 'dashboard',
      label: (
        <>
          <DashboardOutlined />
          Dashboard
        </>
      ),
      children: <Dashboard />,
    },
    {
      key: 'kanban',
      label: (
        <>
          <SwitcherOutlined />
          Kanban Board
        </>
      ),
      children: <KanbanBoardPage />,
    },
    {
      key: 'tasklist',
      label: (
        <>
          <UnorderedListOutlined />
          Danh sách Task
        </>
      ),
      children: <TaskListPage />,
    },
  ];

  return (
    <div className={styles.th09Container}>
      <Card className={styles.mainCard}>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={items}
          size="large"
        />
      </Card>
    </div>
  );
};

export default TH09;
