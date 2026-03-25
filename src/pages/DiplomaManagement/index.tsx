import React from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Card, Row, Col, Button } from 'antd';
import { BookOutlined, FileTextOutlined, SettingOutlined, SearchOutlined, BarChartOutlined } from '@ant-design/icons';
import { history } from 'umi';

const DiplomaManagement: React.FC = () => {
  const menuItems = [
    {
      title: 'Quản lý sổ văn bằng',
      description: 'Quản lý các sổ văn bằng theo năm',
      icon: <BookOutlined style={{ fontSize: 48, color: '#1890ff' }} />,
      path: '/diploma-management/diploma-book',
    },
    {
      title: 'Quyết định tốt nghiệp',
      description: 'Quản lý các quyết định tốt nghiệp',
      icon: <FileTextOutlined style={{ fontSize: 48, color: '#52c41a' }} />,
      path: '/diploma-management/graduation-decision',
    },
    {
      title: 'Cấu hình biểu mẫu',
      description: 'Cấu hình các trường thông tin văn bằng',
      icon: <SettingOutlined style={{ fontSize: 48, color: '#faad14' }} />,
      path: '/diploma-management/diploma-field',
    },
    {
      title: 'Thông tin văn bằng',
      description: 'Quản lý thông tin văn bằng của sinh viên',
      icon: <FileTextOutlined style={{ fontSize: 48, color: '#f5222d' }} />,
      path: '/diploma-management/diploma-info',
    },
    {
      title: 'Tra cứu văn bằng',
      description: 'Tra cứu thông tin văn bằng tốt nghiệp',
      icon: <SearchOutlined style={{ fontSize: 48, color: '#722ed1' }} />,
      path: '/diploma-management/search',
    },
    {
      title: 'Thống kê tra cứu',
      description: 'Xem thống kê lượt tra cứu văn bằng',
      icon: <BarChartOutlined style={{ fontSize: 48, color: '#eb2f96' }} />,
      path: '/diploma-management/statistics',
    },
  ];

  return (
    <PageContainer title="Quản lý văn bằng tốt nghiệp">
      <Row gutter={[16, 16]}>
        {menuItems.map((item) => (
          <Col xs={24} sm={12} md={8} lg={6} key={item.path}>
            <Card
              hoverable
              style={{ textAlign: 'center', height: '100%' }}
              onClick={() => history.push(item.path)}
            >
              <div style={{ marginBottom: 16 }}>
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p style={{ color: '#666' }}>{item.description}</p>
            </Card>
          </Col>
        ))}
      </Row>
    </PageContainer>
  );
};

export default DiplomaManagement;