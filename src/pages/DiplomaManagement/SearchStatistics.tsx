import React, { useState, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Card, Table, Statistic, Row, Col } from 'antd';
import { getSearchStats } from '@/services/diploma';
import { SearchStats } from '@/models/diploma';

const SearchStatistics: React.FC = () => {
  const [data, setData] = useState<SearchStats[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getSearchStats();
      setData(response.data);
    } catch (error) {
      console.error('Lỗi khi tải dữ liệu thống kê');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const totalSearches = data.reduce((sum, item) => sum + item.searchCount, 0);

  const columns = [
    {
      title: 'ID Quyết định',
      dataIndex: 'decisionId',
      key: 'decisionId',
    },
    {
      title: 'Số lượt tra cứu',
      dataIndex: 'searchCount',
      key: 'searchCount',
      sorter: (a: SearchStats, b: SearchStats) => b.searchCount - a.searchCount,
    },
  ];

  return (
    <PageContainer>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={24}>
          <Card>
            <Statistic
              title="Tổng số lượt tra cứu"
              value={totalSearches}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
      </Row>

      <Card title="Thống kê lượt tra cứu theo quyết định">
        <Table
          columns={columns}
          dataSource={data}
          rowKey="decisionId"
          loading={loading}
          pagination={false}
        />
      </Card>
    </PageContainer>
  );
};

export default SearchStatistics;