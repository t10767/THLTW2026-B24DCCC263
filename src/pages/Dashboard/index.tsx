import React, { useMemo } from 'react';
import { Card, Row, Col, Statistic, Progress, Badge } from 'antd';
import useProductModel from '@/models/product';
import useOrderModel from '@/models/order';

const DashboardPage: React.FC = () => {
  const { products } = useProductModel();
  const { orders } = useOrderModel(products, () => {});

  const totalProducts = products.length;
  const totalStockValue = useMemo(() => products.reduce((sum, p) => sum + p.price * p.quantity, 0), [products]);
  const totalOrders = orders.length;
  const revenue = useMemo(() => orders.filter(o => o.status === 'Hoàn thành').reduce((sum, o) => sum + o.totalAmount, 0), [orders]);

  const orderStatusCounts = useMemo(() => {
    const counts: Record<string, number> = { 'Chờ xử lý': 0, 'Đang giao': 0, 'Hoàn thành': 0, 'Đã hủy': 0 };
    orders.forEach(o => { counts[o.status]++; });
    return counts;
  }, [orders]);

  const statusColors: Record<string, string> = {
    'Chờ xử lý': 'orange',
    'Đang giao': 'blue',
    'Hoàn thành': 'green',
    'Đã hủy': 'red',
  };

  return (
    <div style={{ padding: 20 }}>
      <Row gutter={16}>
        <Col span={6}>
          <Card>
            <Statistic title="Tổng sản phẩm" value={totalProducts} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="Tổng giá trị tồn kho" value={totalStockValue} precision={0} suffix="₫" />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="Tổng số đơn hàng" value={totalOrders} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="Doanh thu (Hoàn thành)" value={revenue} precision={0} suffix="₫" />
          </Card>
        </Col>
      </Row>

      <Card title="Đơn hàng theo trạng thái" style={{ marginTop: 20 }}>
        {Object.entries(orderStatusCounts).map(([status, count]) => (
          <div key={status} style={{ marginBottom: 10 }}>
            <span style={{ width: 120, display: 'inline-block' }}>{status}</span>
            <Progress percent={totalOrders ? (count / totalOrders) * 100 : 0} strokeColor={statusColors[status]} />
            <Badge count={count} style={{ backgroundColor: statusColors[status], marginLeft: 10 }} />
          </div>
        ))}
      </Card>
    </div>
  );
};

export default DashboardPage;
