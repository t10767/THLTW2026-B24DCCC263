import React from 'react';
import { Card, Row, Col, Statistic, Empty, Timeline, Badge, Tag, Space, Tooltip } from 'antd';
import Chart from 'react-apexcharts';
import {
  FireOutlined,
  TeamOutlined,
  ThunderboltOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import {
  useFitnessWorkouts,
  useFitnessMetrics,
  useFitnessGoals,
  useFitnessDashboard,
  getWeeklyWorkoutStats,
  getWeightHistory,
  getRecentWorkouts,
} from '@/hooks/useFitness';
import styles from './dashboard.less';

export default function Dashboard() {
  const { workouts } = useFitnessWorkouts();
  const { metrics } = useFitnessMetrics();
  const { goals } = useFitnessGoals();

  const dashboardMetrics = useFitnessDashboard(workouts, metrics, goals);
  const weeklyStats = getWeeklyWorkoutStats(workouts);
  const weightHistory = getWeightHistory(metrics);
  const recentWorkouts = getRecentWorkouts(workouts);

  // Prepare data for weekly chart
  const weeklyChartOptions = {
    chart: {
      type: 'bar',
      height: 300,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        borderRadius: 8,
        dataLabels: { position: 'top' },
      },
    },
    dataLabels: {
      enabled: true,
      offsetY: -20,
    },
    grid: { borderColor: '#f0f0f0' },
    xaxis: {
      categories: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4', 'Tuần 5'],
    },
    yaxis: {
      title: { text: 'Số buổi tập' },
    },
    colors: ['#1890ff'],
  };

  const weeklyChartSeries = [
    {
      name: 'Buổi tập',
      data: [weeklyStats[0] || 0, weeklyStats[1] || 0, weeklyStats[2] || 0, weeklyStats[3] || 0, weeklyStats[4] || 0],
    },
  ];

  // Prepare data for weight chart
  const weightChartOptions = {
    chart: {
      type: 'line',
      height: 300,
      toolbar: { show: false },
    },
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    markers: {
      size: 4,
      hover: { size: 6 },
    },
    grid: { borderColor: '#f0f0f0' },
    xaxis: {
      categories: weightHistory.map((w) => new Date(w.date).toLocaleDateString('vi-VN')),
      type: 'category',
    },
    yaxis: {
      title: { text: 'Cân nặng (kg)' },
    },
    colors: ['#1890ff'],
    tooltip: {
      theme: 'light',
    },
  };

  const weightChartSeries = [
    {
      name: 'Cân nặng',
      data: weightHistory.map((w) => w.weight),
    },
  ];

  const getWorkoutTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      Cardio: 'volcano',
      Strength: 'gold',
      Yoga: 'cyan',
      HIIT: 'red',
      Other: 'default',
    };
    return colors[type] || 'default';
  };

  const getWorkoutStatusIcon = (status: string) => {
    return status === 'Completed' ? (
      <CheckCircleOutlined style={{ color: '#52c41a' }} />
    ) : (
      <Badge status="error" text="" />
    );
  };

  return (
    <div className={styles.dashboard}>
      {/* Metrics Cards */}
      <Card className={styles.metricsCard}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Statistic
              title="Tổng buổi tập (tháng)"
              value={dashboardMetrics.totalWorkouts}
              prefix={<ThunderboltOutlined />}
              suffix="buổi"
            />
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Statistic
              title="Tổng calo đã đốt"
              value={dashboardMetrics.totalCalories}
              prefix={<FireOutlined />}
              suffix="kcal"
            />
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Statistic
              title="Số ngày tập liên tiếp"
              value={dashboardMetrics.streak}
              prefix={<TeamOutlined />}
              suffix="ngày"
            />
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Statistic
              title="Mục tiêu hoàn thành"
              value={dashboardMetrics.goalCompletion}
              suffix="%"
              valueStyle={{ color: '#1890ff' }}
            />
          </Col>
        </Row>
      </Card>

      {/* Charts */}
      <Row gutter={[16, 16]} className={styles.chartsRow}>
        <Col xs={24} lg={12}>
          <Card title="Số buổi tập theo tuần" className={styles.chartCard}>
            {weeklyStats.some((s) => s > 0) ? (
              <Chart
                options={weeklyChartOptions}
                series={weeklyChartSeries}
                type="bar"
                height={300}
              />
            ) : (
              <Empty description="Không có dữ liệu" />
            )}
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Biến động cân nặng" className={styles.chartCard}>
            {weightHistory.length > 0 ? (
              <Chart
                options={weightChartOptions}
                series={weightChartSeries}
                type="line"
                height={300}
              />
            ) : (
              <Empty description="Không có dữ liệu" />
            )}
          </Card>
        </Col>
      </Row>

      {/* Recent Workouts Timeline */}
      <Card title="5 buổi tập gần nhất" className={styles.timelineCard}>
        {recentWorkouts.length > 0 ? (
          <Timeline
            items={recentWorkouts.map((workout, index) => ({
              key: workout.id,
              color: workout.status === 'Completed' ? 'green' : 'red',
              children: (
                <div className={styles.timelineItem}>
                  <Space direction="vertical" style={{ width: '100%' }} size={4}>
                    <Space>
                      {getWorkoutStatusIcon(workout.status)}
                      <strong>{new Date(workout.date).toLocaleDateString('vi-VN')}</strong>
                      <Tag color={getWorkoutTypeColor(workout.type)}>{workout.type}</Tag>
                      <Tag color="blue">{workout.duration} phút</Tag>
                      <Tag color="orange">{workout.calories} kcal</Tag>
                    </Space>
                    {workout.notes && <div className={styles.notes}>Ghi chú: {workout.notes}</div>}
                  </Space>
                </div>
              ),
            }))}
          />
        ) : (
          <Empty description="Không có dữ liệu" />
        )}
      </Card>
    </div>
  );
}
