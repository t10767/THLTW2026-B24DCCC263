import React from 'react';
import { Card, Typography, Row, Col, Avatar } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import styles from './index.less';

const { Title, Paragraph } = Typography;

const About: React.FC = () => {
  return (
    <div className={styles.about}>
      <Card>
        <Row gutter={[24, 24]}>
          <Col xs={24} md={8}>
            <div style={{ textAlign: 'center' }}>
              <Avatar size={120} icon={<UserOutlined />} />
              <Title level={3} style={{ marginTop: 16 }}>Tác giả Blog</Title>
              <Paragraph>Chào mừng bạn đến với blog cá nhân của tôi!</Paragraph>
            </div>
          </Col>
          <Col xs={24} md={16}>
            <Title level={2}>Giới thiệu</Title>
            <Paragraph>
              Đây là blog cá nhân nơi tôi chia sẻ những kiến thức, kinh nghiệm và suy nghĩ của mình
              về lập trình, công nghệ và cuộc sống hàng ngày.
            </Paragraph>
            <Paragraph>
              Blog được xây dựng bằng React, TypeScript và Ant Design, sử dụng UMI framework
              để quản lý routing và state management.
            </Paragraph>
            <Paragraph>
              Các chủ đề chính bao gồm:
            </Paragraph>
            <ul>
              <li>Lập trình web với React và Node.js</li>
              <li>Công nghệ mới và xu hướng</li>
              <li>Kinh nghiệm làm việc và học tập</li>
              <li>Review sách và công cụ</li>
            </ul>
            <Paragraph>
              Cảm ơn bạn đã ghé thăm blog của tôi. Hy vọng bạn sẽ tìm thấy những nội dung hữu ích!
            </Paragraph>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default About;