import React from 'react';
import { Card, Row, Col, Statistic, Tag, Space, Button } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, AlertOutlined, PlusOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import styles from './Dashboard.less';

const Dashboard: React.FC = () => {
  const { getStatistics, tasks } = useModel('task');
  const { total, completed, overdue } = getStatistics();
  const inProgress = tasks.filter(t => t.status === 'inProgress').length;

  return (
    <div className={styles.dashboard}>
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable className={styles.statisticCard}>
            <Statistic
              title="Tổng số task"
              value={total}
              prefix={<ClockCircleOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable className={styles.statisticCard}>
            <Statistic
              title="Đang làm"
              value={inProgress}
              prefix={<AlertOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable className={styles.statisticCard}>
            <Statistic
              title="Hoàn thành"
              value={completed}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable className={styles.statisticCard}>
            <Statistic
              title="Quá hạn"
              value={overdue}
              prefix={<AlertOutlined style={{ color: '#ff4d4f' }} />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
      </Row>

      <Card className={styles.overviewCard} style={{ marginTop: 24 }}>
        <h2>Tổng quan công việc</h2>
        <Row gutter={[16, 16]}>
          <Col xs={24}>
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <div>
                <p className={styles.label}>Tiến độ hoàn thành</p>
                <div className={styles.progressBar}>
                  <div 
                    className={styles.progress}
                    style={{ width: `${total > 0 ? (completed / total) * 100 : 0}%` }}
                  />
                </div>
                <p className={styles.progressText}>
                  {completed} / {total} task hoàn thành
                </p>
              </div>

              <div>
                <p className={styles.label}>Thống kê trạng thái</p>
                <Space wrap>
                  <Tag color="blue">Cần làm: {tasks.filter(t => t.status === 'todo').length}</Tag>
                  <Tag color="orange">Đang làm: {inProgress}</Tag>
                  <Tag color="green">Hoàn thành: {completed}</Tag>
                  <Tag color="red">Quá hạn: {overdue}</Tag>
                </Space>
              </div>
            </Space>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default Dashboard;
