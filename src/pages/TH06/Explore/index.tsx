import React, { useMemo, useState } from 'react';
import {
  Card,
  Row,
  Col,
  Button,
  Select,
  Input,
  Space,
  Rate,
  Tag,
  Result,
  Drawer,
  Descriptions,
  Typography,
  Grid,
  Segmented,
} from 'antd';
import { SearchOutlined, ExportOutlined } from '@ant-design/icons';
import type { Destination, DestinationType } from '@/models/travelplan';
import { defaultDestinations } from '@/models/travelplan';
import { getData, setData } from '@/utils/storage';

const { Title, Paragraph, Text } = Typography;
const { useBreakpoint } = Grid;

interface DestinationWithReview extends Destination {
  priceLevel?: number;
  distanceFromHN?: number;
}

export default function ExploreDestinations() {
  const screens = useBreakpoint();
  const [destinations, setDestinations] = useState<Destination[]>(() => {
    const stored = getData<Destination[]>('destinations');
    return stored && stored.length > 0 ? stored : defaultDestinations;
  });

  const [searchText, setSearchText] = useState('');
  const [selectedType, setSelectedType] = useState<DestinationType | 'all'>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'price' | 'name' | 'budget'>('rating');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000000]);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [drawerVisible, setDrawerVisible] = useState(false);

  const filteredAndSortedDestinations = useMemo(() => {
    let filtered = destinations.filter((dest) => {
      const matchSearch =
        dest.name.toLowerCase().includes(searchText.toLowerCase()) ||
        dest.location.toLowerCase().includes(searchText.toLowerCase()) ||
        dest.description.toLowerCase().includes(searchText.toLowerCase());

      const matchType = selectedType === 'all' || dest.type === selectedType;
      const matchRating = dest.rating >= ratingFilter;

      const totalCost = dest.costs.food + dest.costs.accommodation + dest.costs.transport;
      const matchPrice = totalCost >= priceRange[0] && totalCost <= priceRange[1];

      return matchSearch && matchType && matchRating && matchPrice;
    });

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'price': {
          const costA = a.costs.food + a.costs.accommodation + a.costs.transport;
          const costB = b.costs.food + b.costs.accommodation + b.costs.transport;
          return costA - costB;
        }
        case 'name':
          return a.name.localeCompare(b.name, 'vi');
        case 'budget':
          return b.costs.accommodation - a.costs.accommodation;
        default:
          return 0;
      }
    });

    return filtered;
  }, [destinations, searchText, selectedType, sortBy, priceRange, ratingFilter]);

  const handleSelectDestination = (destination: Destination) => {
    setSelectedDestination(destination);
    setDrawerVisible(true);
  };

  const handleAddToPlan = (destination: Destination) => {
    // Navigate to plan page with this destination
    window.location.href = `/th06/plan?destinationId=${destination.id}`;
  };

  const getTypeColor = (type: DestinationType): string => {
    const colors: Record<DestinationType, string> = {
      beach: 'blue',
      mountain: 'green',
      city: 'orange',
      rural: 'cyan',
      historical: 'purple',
    };
    return colors[type];
  };

  const getTypeLabel = (type: DestinationType): string => {
    const labels: Record<DestinationType, string> = {
      beach: 'Biển',
      mountain: 'Núi',
      city: 'Thành phố',
      rural: 'Nông thôn',
      historical: 'Lịch sử',
    };
    return labels[type];
  };

  const colSpan = screens.xs ? 24 : screens.sm ? 12 : screens.md ? 8 : 6;

  return (
    <div style={{ padding: screens.xs ? '12px' : '24px', background: '#f5f5f5', minHeight: '100vh' }}>
      {/* Header */}
      <Title level={2} style={{ marginBottom: '24px' }}>
        🌍 Khám Phá Điểm Đến
      </Title>

      {/* Filters */}
      <Card
        style={{
          marginBottom: '24px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}
      >
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          {/* Search */}
          <Input
            placeholder="🔍 Tìm kiếm điểm đến, vị trí..."
            prefix={<SearchOutlined />}
            size="large"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            allowClear
          />

          {/* Filters Row */}
          <Row gutter={[12, 12]} wrap>
            <Col xs={24} sm={12} md={6}>
              <Select
                placeholder="Loại hình"
                value={selectedType}
                onChange={setSelectedType}
                style={{ width: '100%' }}
                options={[
                  { label: 'Tất cả', value: 'all' },
                  { label: 'Biển/Bãi biển', value: 'beach' },
                  { label: 'Núi/Cao nguyên', value: 'mountain' },
                  { label: 'Thành phố', value: 'city' },
                  { label: 'Nông thôn', value: 'rural' },
                  { label: 'Lịch sử', value: 'historical' },
                ]}
              />
            </Col>

            <Col xs={24} sm={12} md={6}>
              <Select
                placeholder="Sắp xếp theo"
                value={sortBy}
                onChange={setSortBy}
                style={{ width: '100%' }}
                options={[
                  { label: 'Đánh giá cao nhất', value: 'rating' },
                  { label: 'Giá rẻ nhất', value: 'price' },
                  { label: 'Tên A-Z', value: 'name' },
                  { label: 'Chi phí lưu trú', value: 'budget' },
                ]}
              />
            </Col>

            <Col xs={24} sm={12} md={6}>
              <div>
                <Text style={{ display: 'block', marginBottom: '8px' }}>Đánh giá tối thiểu:</Text>
                <Rate
                  value={ratingFilter}
                  onChange={setRatingFilter}
                  style={{ fontSize: '20px' }}
                />
              </div>
            </Col>

            <Col xs={24} sm={12} md={6}>
              <Button block size="large" onClick={() => {
                setSearchText('');
                setSelectedType('all');
                setSortBy('rating');
                setRatingFilter(0);
                setPriceRange([0, 1000000]);
              }}>
                Reset Bộ Lọc
              </Button>
            </Col>
          </Row>

          <Text type="secondary">
            Tìm thấy <strong>{filteredAndSortedDestinations.length}</strong> điểm đến
          </Text>
        </Space>
      </Card>

      {/* Destinations Grid */}
      {filteredAndSortedDestinations.length === 0 ? (
        <Result
          status="empty"
          title="Không tìm thấy điểm đến"
          subTitle="Vui lòng thử lại với bộ lọc khác"
          style={{ marginTop: '48px' }}
        />
      ) : (
        <Row gutter={[16, 16]}>
          {filteredAndSortedDestinations.map((destination) => (
            <Col key={destination.id} xs={24} sm={12} md={8} lg={6}>
              <Card
                hoverable
                cover={
                  <div
                    style={{
                      height: '200px',
                      backgroundImage: `url(${destination.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      cursor: 'pointer',
                      position: 'relative',
                    }}
                    onClick={() => handleSelectDestination(destination)}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0,0,0,0.3)',
                        opacity: 0,
                        transition: 'opacity 0.3s',
                      }}
                      className="hover-overlay"
                    />
                    <Tag
                      color={getTypeColor(destination.type)}
                      style={{
                        position: 'absolute',
                        top: '8px',
                        right: '8px',
                      }}
                    >
                      {getTypeLabel(destination.type)}
                    </Tag>
                  </div>
                }
                style={{ height: '100%' }}
              >
                <div style={{ minHeight: '200px', display: 'flex', flexDirection: 'column' }}>
                  <Title level={4} style={{ margin: '0 0 8px 0' }}>
                    {destination.name}
                  </Title>
                  <Text type="secondary" style={{ fontSize: '12px', marginBottom: '8px' }}>
                    📍 {destination.location}
                  </Text>

                  <div style={{ margin: '8px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Rate disabled value={destination.rating} style={{ fontSize: '14px' }} />
                    <Text type="secondary">({destination.reviewCount})</Text>
                  </div>

                  <Paragraph
                    ellipsis={{ rows: 2 }}
                    style={{ fontSize: '12px', flex: 1, margin: '8px 0' }}
                  >
                    {destination.description}
                  </Paragraph>

                  <div style={{ fontSize: '12px', margin: '8px 0', padding: '8px', background: '#fafafa', borderRadius: '4px' }}>
                    <div>🍽️ Ăn uống: {destination.costs.food.toLocaleString()}đ</div>
                    <div>🏨 Lưu trú: {destination.costs.accommodation.toLocaleString()}đ/đêm</div>
                    <div>🚗 Di chuyển: {destination.costs.transport.toLocaleString()}đ</div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      gap: '8px',
                      marginTop: 'auto',
                    }}
                  >
                    <Button
                      type="primary"
                      block
                      size="small"
                      onClick={() => handleAddToPlan(destination)}
                    >
                      Thêm vào kế hoạch
                    </Button>
                    <Button
                      type="dashed"
                      block
                      size="small"
                      onClick={() => handleSelectDestination(destination)}
                    >
                      Chi tiết
                    </Button>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {/* Detail Drawer */}
      <Drawer
        title={selectedDestination?.name}
        placement="right"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        width={screens.xs ? '100%' : screens.sm ? '80%' : 500}
      >
        {selectedDestination && (
          <Space direction="vertical" style={{ width: '100%' }} size="large">
            <img
              src={selectedDestination.image}
              alt={selectedDestination.name}
              style={{
                width: '100%',
                height: '300px',
                objectFit: 'cover',
                borderRadius: '8px',
              }}
            />

            <Descriptions column={1} size="small" bordered>
              <Descriptions.Item label="Loại hình">
                <Tag color={getTypeColor(selectedDestination.type)}>
                  {getTypeLabel(selectedDestination.type)}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Vị trí">
                {selectedDestination.location}
              </Descriptions.Item>
              <Descriptions.Item label="Đánh giá">
                <Rate disabled value={selectedDestination.rating} />
                <span style={{ marginLeft: '8px' }}>
                  ({selectedDestination.reviewCount} đánh giá)
                </span>
              </Descriptions.Item>
              <Descriptions.Item label="Thời gian tham quan">
                {selectedDestination.viewingTime} giờ
              </Descriptions.Item>
              <Descriptions.Item label="Tháng tốt nhất để đến">
                {selectedDestination.bestMonths.join(', ')}
              </Descriptions.Item>
            </Descriptions>

            <div>
              <Title level={5}>📝 Mô tả</Title>
              <Paragraph>{selectedDestination.description}</Paragraph>
            </div>

            <div>
              <Title level={5}>💰 Chi phí ước tính</Title>
              <ul>
                <li>Ăn uống: {selectedDestination.costs.food.toLocaleString()}đ</li>
                <li>Lưu trú: {selectedDestination.costs.accommodation.toLocaleString()}đ/đêm</li>
                <li>Di chuyển: {selectedDestination.costs.transport.toLocaleString()}đ</li>
              </ul>
            </div>

            <div>
              <Title level={5}>🎯 Điểm tham quan</Title>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {selectedDestination.attractions.map((attr) => (
                  <Tag key={attr} color="cyan">
                    {attr}
                  </Tag>
                ))}
              </div>
            </div>

            <Button
              type="primary"
              block
              size="large"
              icon={<ExportOutlined />}
              onClick={() => {
                setDrawerVisible(false);
                handleAddToPlan(selectedDestination);
              }}
            >
              Thêm vào kế hoạch du lịch
            </Button>
          </Space>
        )}
      </Drawer>

      <style>{`
        .hover-overlay {
          opacity: 0 !important;
        }
        
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </div>
  );
}
