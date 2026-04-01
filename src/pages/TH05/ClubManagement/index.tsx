import React, { useEffect, useMemo, useState } from 'react';
import {
  Badge,
  Button,
  Card,
  Col,
  Form,
  Input,
  Modal,
  Row,
  Select,
  Space,
  Statistic,
  Switch,
  Table,
  Tabs,
  Typography,
} from 'antd';
import ColumnChart from '@/components/Chart/ColumnChart';
import { getData, setData } from '@/utils/storage';

const { Paragraph, Text, Title } = Typography;
const { TabPane } = Tabs;
const { TextArea } = Input;

const formatTime = (date = new Date()) =>
  new Intl.DateTimeFormat('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);

const defaultClubs = [
  {
    id: 1,
    avatar: 'https://i.pravatar.cc/80?img=32',
    name: 'CLB Công nghệ thông tin',
    founded: '2021-09-15',
    description: '<p>CLB dành cho sinh viên yêu thích lập trình, phần mềm và công nghệ mới.</p>',
    leader: 'Nguyễn Văn An',
    active: true,
  },
  {
    id: 2,
    avatar: 'https://i.pravatar.cc/80?img=47',
    name: 'CLB Văn nghệ',
    founded: '2020-06-10',
    description: '<p>CLB biểu diễn, văn hóa văn nghệ và nghệ thuật.</p>',
    leader: 'Lê Thị Hoa',
    active: true,
  },
  {
    id: 3,
    avatar: 'https://i.pravatar.cc/80?img=8',
    name: 'CLB Thể thao',
    founded: '2019-03-20',
    description: '<p>CLB tổ chức các hoạt động bóng đá, cầu lông, bóng bàn...</p>',
    leader: 'Phạm Minh Tuấn',
    active: false,
  },
];

const defaultRegistrations = [
  {
    id: 101,
    fullName: 'Trần Quốc Bảo',
    email: 'bao.tran@example.com',
    phone: '0912345678',
    gender: 'Nam',
    address: 'Hà Nội',
    skills: 'Lập trình React, viết báo cáo',
    clubId: 1,
    reason: 'Muốn rèn luyện kỹ năng công nghệ và tham gia dự án thực tế.',
    status: 'Pending',
    comment: '',
    history: [{ action: 'Created', time: formatTime(), note: 'Đơn mới được tạo' }],
  },
  {
    id: 102,
    fullName: 'Nguyễn Thị Mai',
    email: 'mai.nguyen@example.com',
    phone: '0987654321',
    gender: 'Nữ',
    address: 'TP. Hồ Chí Minh',
    skills: 'Hát, nhảy, MC',
    clubId: 2,
    reason: 'Muốn phát triển năng khiếu nghệ thuật và tham gia chương trình văn nghệ.',
    status: 'Approved',
    comment: '',
    history: [{ action: 'Approved', time: formatTime(), note: 'Duyệt đơn tự động khi tạo mẫu' }],
  },
  {
    id: 103,
    fullName: 'Phan Minh Anh',
    email: 'minhanh.phan@example.com',
    phone: '0901122334',
    gender: 'Nam',
    address: 'Đà Nẵng',
    skills: 'Cầu lông, chạy bộ',
    clubId: 3,
    reason: 'Muốn tham gia rèn luyện thể lực và gặp gỡ bạn bè.',
    status: 'Rejected',
    comment: 'Chưa đáp ứng yêu cầu ban đầu.',
    history: [{ action: 'Rejected', time: formatTime(), note: 'Chưa có đủ kinh nghiệm thể thao' }],
  },
];

type StatusType = 'Pending' | 'Approved' | 'Rejected';

const statusColor: Record<StatusType, string> = {
  Pending: 'orange',
  Approved: 'green',
  Rejected: 'red',
};

const ClubManagement: React.FC = () => {
  const [clubs, setClubs] = useState<any[]>([]);
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [clubSearch, setClubSearch] = useState('');
  const [regSearch, setRegSearch] = useState('');
  const [memberSearch, setMemberSearch] = useState('');
  const [membersClubFilter, setMembersClubFilter] = useState<number | null>(null);
  const [selectedRegistrations, setSelectedRegistrations] = useState<React.Key[]>([]);
  const [selectedMembers, setSelectedMembers] = useState<React.Key[]>([]);
  const [clubModalVisible, setClubModalVisible] = useState(false);
  const [clubEditing, setClubEditing] = useState<any>(null);
  const [regModalVisible, setRegModalVisible] = useState(false);
  const [regModalMode, setRegModalMode] = useState<'add' | 'edit' | 'view'>('add');
  const [currentRegistration, setCurrentRegistration] = useState<any>(null);
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [historyLogs, setHistoryLogs] = useState<any[]>([]);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [reviewTargetIds, setReviewTargetIds] = useState<number[]>([]);
  const [transferModalOpen, setTransferModalOpen] = useState(false);
  const [transferClubId, setTransferClubId] = useState<number | null>(null);
  const [viewMembersClub, setViewMembersClub] = useState<any>(null);
  const [viewMembersModalOpen, setViewMembersModalOpen] = useState(false);

  const [clubForm] = Form.useForm();
  const [regForm] = Form.useForm();

  useEffect(() => {
    const savedClubs = getData('th05_clubs');
    const savedRegistrations = getData('th05_registrations');
    setClubs(savedClubs.length ? savedClubs : defaultClubs);
    setRegistrations(savedRegistrations.length ? savedRegistrations : defaultRegistrations);
  }, []);

  useEffect(() => {
    setData('th05_clubs', clubs);
  }, [clubs]);

  useEffect(() => {
    setData('th05_registrations', registrations);
  }, [registrations]);

  const clubsByName = useMemo(
    () =>
      clubs.filter((item) =>
        item.name.toLowerCase().includes(clubSearch.trim().toLowerCase()) ||
        item.leader.toLowerCase().includes(clubSearch.trim().toLowerCase()),
      ),
    [clubs, clubSearch],
  );

  const registrationsBySearch = useMemo(() => {
    const query = regSearch.trim().toLowerCase();
    return registrations.filter((item) => {
      if (!query) return true;
      return (
        item.fullName.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query) ||
        item.phone.toLowerCase().includes(query) ||
        item.reason.toLowerCase().includes(query) ||
        item.skills.toLowerCase().includes(query)
      );
    });
  }, [registrations, regSearch]);

  const approvedMembers = useMemo(() => registrations.filter((item) => item.status === 'Approved'), [registrations]);

  const membersBySearch = useMemo(() => {
    const query = memberSearch.trim().toLowerCase();
    return approvedMembers.filter((item) => {
      if (membersClubFilter && item.clubId !== membersClubFilter) {
        return false;
      }
      if (!query) return true;
      return (
        item.fullName.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query) ||
        item.phone.toLowerCase().includes(query) ||
        item.skills.toLowerCase().includes(query)
      );
    });
  }, [approvedMembers, memberSearch, membersClubFilter]);

  const reportData = useMemo(() => {
    const totalClubs = clubs.length;
    const pending = registrations.filter((item) => item.status === 'Pending').length;
    const approved = registrations.filter((item) => item.status === 'Approved').length;
    const rejected = registrations.filter((item) => item.status === 'Rejected').length;
    const clubNames = clubs.map((club) => club.name);
    const pendingCounts = clubs.map((club) => registrations.filter((item) => item.clubId === club.id && item.status === 'Pending').length);
    const approvedCounts = clubs.map((club) => registrations.filter((item) => item.clubId === club.id && item.status === 'Approved').length);
    const rejectedCounts = clubs.map((club) => registrations.filter((item) => item.clubId === club.id && item.status === 'Rejected').length);

    return {
      totalClubs,
      pending,
      approved,
      rejected,
      clubNames,
      pendingCounts,
      approvedCounts,
      rejectedCounts,
    };
  }, [clubs, registrations]);

  const getClubName = (clubId: number) => clubs.find((club) => club.id === clubId)?.name || 'Chưa chọn';

  const persistRegistrations = (next: any[]) => {
    setRegistrations(next);
  };

  const persistClubs = (next: any[]) => {
    setClubs(next);
  };

  const openClubModal = (club?: any) => {
    if (club) {
      setClubEditing(club);
      clubForm.setFieldsValue(club);
    } else {
      setClubEditing(null);
      clubForm.resetFields();
    }
    setClubModalVisible(true);
  };

  const handleClubSave = () => {
    clubForm.validateFields().then((values) => {
      const next = clubEditing
        ? clubs.map((item) => (item.id === clubEditing.id ? { ...item, ...values } : item))
        : [{ id: Date.now(), ...values }, ...clubs];
      persistClubs(next);
      setClubModalVisible(false);
    });
  };

  const deleteClub = (clubId: number) => {
    Modal.confirm({
      title: 'Xác nhận xóa câu lạc bộ',
      content: 'Sau khi xóa, các đơn đăng ký thuộc CLB này vẫn giữ nguyên nhưng không có CLB.',
      onOk: () => {
        persistClubs(clubs.filter((item) => item.id !== clubId));
      },
    });
  };

  const openRegistrationModal = (mode: 'add' | 'edit' | 'view', record?: any) => {
    setRegModalMode(mode);
    setCurrentRegistration(record || null);
    if (record) {
      regForm.setFieldsValue(record);
    } else {
      regForm.resetFields();
    }
    setRegModalVisible(true);
  };

  const handleRegistrationSave = () => {
    regForm.validateFields().then((values) => {
      const now = formatTime();
      if (regModalMode === 'add') {
        const newReg = {
          id: Date.now(),
          ...values,
          status: 'Pending',
          comment: '',
          history: [{ action: 'Created', time: now, note: 'Đơn đăng ký mới' }],
        };
        persistRegistrations([newReg, ...registrations]);
      } else if (currentRegistration) {
        const next = registrations.map((item) =>
          item.id === currentRegistration.id
            ? {
                ...item,
                ...values,
                history: [
                  ...item.history,
                  { action: 'Edited', time: now, note: 'Chỉnh sửa thông tin đơn' },
                ],
              }
            : item,
        );
        persistRegistrations(next);
      }
      setRegModalVisible(false);
    });
  };

  const deleteRegistration = (regId: number) => {
    Modal.confirm({
      title: 'Xác nhận xóa đơn đăng ký',
      onOk: () => {
        persistRegistrations(registrations.filter((item) => item.id !== regId));
      },
    });
  };

  const openHistoryModal = (history: any[]) => {
    setHistoryLogs(history);
    setHistoryModalOpen(true);
  };

  const performReview = (action: 'Approved' | 'Rejected', ids: number[]) => {
    if (!ids.length) return;
    if (action === 'Rejected') {
      setReviewTargetIds(ids);
      setRejectReason('');
      setRejectModalOpen(true);
      return;
    }
    Modal.confirm({
      title: `Xác nhận ${action.toLowerCase()} đơn đã chọn`,
      content: `Bạn có chắc chắn duyệt ${ids.length} đơn không?`,
      onOk: () => {
        const now = formatTime();
        persistRegistrations(
          registrations.map((item) =>
            ids.includes(item.id)
              ? {
                  ...item,
                  status: action,
                  history: [
                    ...item.history,
                    {
                      action,
                      time: now,
                      note: 'Duyệt đơn hàng loạt',
                    },
                  ],
                }
              : item,
          ),
        );
        setSelectedRegistrations([]);
      },
    });
  };

  const handleRejectConfirm = () => {
    if (!rejectReason.trim()) {
      Modal.warning({ title: 'Vui lòng nhập lý do từ chối' });
      return;
    }
    const now = formatTime();
    persistRegistrations(
      registrations.map((item) =>
        reviewTargetIds.includes(item.id)
          ? {
              ...item,
              status: 'Rejected',
              comment: rejectReason,
              history: [...item.history, { action: 'Rejected', time: now, note: rejectReason }],
            }
          : item,
      ),
    );
    setRejectModalOpen(false);
    setReviewTargetIds([]);
    setSelectedRegistrations([]);
  };

  const viewClubMembers = (club: any) => {
    setViewMembersClub(club);
    setViewMembersModalOpen(true);
  };

  const handleTransferMembers = () => {
    if (!transferClubId) {
      Modal.warning({ title: 'Vui lòng chọn CLB mới' });
      return;
    }
    const now = formatTime();
    persistRegistrations(
      registrations.map((item) =>
        selectedMembers.includes(item.id)
          ? {
              ...item,
              clubId: transferClubId,
              history: [...item.history, { action: 'Transferred', time: now, note: `Chuyển sang CLB ${getClubName(transferClubId)}` }],
            }
          : item,
      ),
    );
    setSelectedMembers([]);
    setTransferClubId(null);
    setTransferModalOpen(false);
  };

  const clubColumns = [
    {
      title: 'Ảnh đại diện',
      dataIndex: 'avatar',
      key: 'avatar',
      render: (value: string) => <img src={value} alt="avatar" style={{ width: 48, borderRadius: 8 }} />,
    },
    {
      title: 'Tên câu lạc bộ',
      dataIndex: 'name',
      key: 'name',
      sorter: (a: any, b: any) => a.name.localeCompare(b.name),
    },
    {
      title: 'Ngày thành lập',
      dataIndex: 'founded',
      key: 'founded',
      sorter: (a: any, b: any) => a.founded.localeCompare(b.founded),
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
      render: (value: string) => <div dangerouslySetInnerHTML={{ __html: value }} />, 
    },
    {
      title: 'Chủ nhiệm',
      dataIndex: 'leader',
      key: 'leader',
      sorter: (a: any, b: any) => a.leader.localeCompare(b.leader),
    },
    {
      title: 'Hoạt động',
      dataIndex: 'active',
      key: 'active',
      filters: [
        { text: 'Hoạt động', value: true },
        { text: 'Không hoạt động', value: false },
      ],
      onFilter: (value: any, record: any) => record.active === value,
      render: (value: boolean) => (
        <Badge color={value ? 'green' : 'red'} text={value ? 'Có' : 'Không'} />
      ),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button type="link" onClick={() => openClubModal(record)}>
            Chỉnh sửa
          </Button>
          <Button type="link" danger onClick={() => deleteClub(record.id)}>
            Xóa
          </Button>
          <Button type="link" onClick={() => viewClubMembers(record)}>
            Thành viên
          </Button>
        </Space>
      ),
    },
  ];

  const registrationColumns = [
    { title: 'Họ tên', dataIndex: 'fullName', key: 'fullName', sorter: (a: any, b: any) => a.fullName.localeCompare(b.fullName) },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'SĐT', dataIndex: 'phone', key: 'phone' },
    { title: 'Giới tính', dataIndex: 'gender', key: 'gender', filters: [{ text: 'Nam', value: 'Nam' }, { text: 'Nữ', value: 'Nữ' }, { text: 'Khác', value: 'Khác' }], onFilter: (value: any, record: any) => record.gender === value },
    { title: 'Địa chỉ', dataIndex: 'address', key: 'address' },
    { title: 'Sở trường', dataIndex: 'skills', key: 'skills' },
    {
      title: 'Câu lạc bộ',
      dataIndex: 'clubId',
      key: 'clubId',
      render: (value: number) => getClubName(value),
      filters: clubs.map((club) => ({ text: club.name, value: club.id })),
      onFilter: (value: any, record: any) => record.clubId === value,
    },
    { title: 'Lý do đăng ký', dataIndex: 'reason', key: 'reason', ellipsis: true },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      filters: [
        { text: 'Pending', value: 'Pending' },
        { text: 'Approved', value: 'Approved' },
        { text: 'Rejected', value: 'Rejected' },
      ],
      onFilter: (value: any, record: any) => record.status === value,
      render: (value: string) => <Badge color={statusColor[value as StatusType]} text={value} />,
    },
    { title: 'Ghi chú', dataIndex: 'comment', key: 'comment', ellipsis: true },
    {
      title: 'Thao tác',
      key: 'actions',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button type="link" onClick={() => openRegistrationModal('view', record)}>
            Xem chi tiết
          </Button>
          <Button type="link" onClick={() => openRegistrationModal('edit', record)}>
            Chỉnh sửa
          </Button>
          <Button type="link" danger onClick={() => deleteRegistration(record.id)}>
            Xóa
          </Button>
          <Button type="link" onClick={() => openHistoryModal(record.history)}>
            Lịch sử
          </Button>
        </Space>
      ),
    },
  ];

  const memberColumns = [
    { title: 'Họ tên', dataIndex: 'fullName', key: 'fullName', sorter: (a: any, b: any) => a.fullName.localeCompare(b.fullName) },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'SĐT', dataIndex: 'phone', key: 'phone' },
    { title: 'Giới tính', dataIndex: 'gender', key: 'gender' },
    { title: 'Địa chỉ', dataIndex: 'address', key: 'address' },
    { title: 'Sở trường', dataIndex: 'skills', key: 'skills', ellipsis: true },
    { title: 'Câu lạc bộ', dataIndex: 'clubId', key: 'clubId', render: (value: number) => getClubName(value) },
  ];

  return (
    <Card style={{ minHeight: '100%' }}>
      <Title level={3}>Quản lý câu lạc bộ và đăng ký thành viên</Title>
      <Tabs defaultActiveKey="clubs" type="line">
        <TabPane tab="Danh sách CLB" key="clubs">
          <Space style={{ marginBottom: 16, width: '100%' }} direction="vertical">
            <Row justify="space-between" gutter={[16, 16]}>
              <Col xs={24} md={14}>
                <Input.Search placeholder="Tìm kiếm CLB hoặc chủ nhiệm" value={clubSearch} onChange={(e) => setClubSearch(e.target.value)} allowClear />
              </Col>
              <Col>
                <Button type="primary" onClick={() => openClubModal()}>
                  Thêm CLB
                </Button>
              </Col>
            </Row>
            <Table rowKey="id" dataSource={clubsByName} columns={clubColumns} pagination={{ pageSize: 6 }} />
          </Space>
        </TabPane>

        <TabPane tab="Đơn đăng ký" key="registrations">
          <Space direction="vertical" style={{ width: '100%' }} size="middle">
            <Row justify="space-between" gutter={[16, 16]}>
              <Col xs={24} md={12}>
                <Input.Search placeholder="Tìm kiếm đơn đăng ký" value={regSearch} onChange={(e) => setRegSearch(e.target.value)} allowClear />
              </Col>
              <Col>
                <Space>
                  <Button type="primary" onClick={() => openRegistrationModal('add')}>
                    Thêm đơn mới
                  </Button>
                  <Button disabled={!selectedRegistrations.length} onClick={() => performReview('Approved', selectedRegistrations as number[])}>
                    Duyệt {selectedRegistrations.length} đơn đã chọn
                  </Button>
                  <Button danger disabled={!selectedRegistrations.length} onClick={() => performReview('Rejected', selectedRegistrations as number[])}>
                    Từ chối {selectedRegistrations.length} đơn đã chọn
                  </Button>
                </Space>
              </Col>
            </Row>
            <Table
              rowKey="id"
              dataSource={registrationsBySearch}
              columns={registrationColumns}
              pagination={{ pageSize: 6 }}
              rowSelection={{
                selectedRowKeys: selectedRegistrations,
                onChange: (keys) => setSelectedRegistrations(keys),
              }}
            />
          </Space>
        </TabPane>

        <TabPane tab="Thành viên CLB" key="members">
          <Space direction="vertical" style={{ width: '100%' }} size="middle">
            <Row justify="space-between" gutter={[16, 16]}>
              <Col xs={24} md={14}>
                <Input.Search placeholder="Tìm kiếm thành viên" value={memberSearch} onChange={(e) => setMemberSearch(e.target.value)} allowClear />
              </Col>
              <Col>
                <Space>
                  <Select
                    placeholder="Chọn CLB để lọc"
                    style={{ minWidth: 240 }}
                    allowClear
                    options={clubs.map((club) => ({ label: club.name, value: club.id }))}
                    value={membersClubFilter || undefined}
                    onChange={(value) => setMembersClubFilter(value || null)}
                  />
                  <Button type="primary" disabled={!selectedMembers.length} onClick={() => setTransferModalOpen(true)}>
                    Chuyển CLB ({selectedMembers.length})
                  </Button>
                </Space>
              </Col>
            </Row>
            <Table
              rowKey="id"
              dataSource={membersBySearch}
              columns={memberColumns}
              pagination={{ pageSize: 6 }}
              rowSelection={{
                selectedRowKeys: selectedMembers,
                onChange: (keys) => setSelectedMembers(keys),
              }}
            />
          </Space>
        </TabPane>

        <TabPane tab="Báo cáo" key="reports">
          <Row gutter={[16, 16]}>
            <Col xs={24} md={6}>
              <Card>
                <Statistic title="Số CLB" value={reportData.totalClubs} />
              </Card>
            </Col>
            <Col xs={24} md={6}>
              <Card>
                <Statistic title="Pending" value={reportData.pending} valueStyle={{ color: '#fa8c16' }} />
              </Card>
            </Col>
            <Col xs={24} md={6}>
              <Card>
                <Statistic title="Approved" value={reportData.approved} valueStyle={{ color: '#52c41a' }} />
              </Card>
            </Col>
            <Col xs={24} md={6}>
              <Card>
                <Statistic title="Rejected" value={reportData.rejected} valueStyle={{ color: '#f5222d' }} />
              </Card>
            </Col>
          </Row>
          <Card style={{ marginTop: 16 }}>
            <ColumnChart
              title="Đơn đăng ký theo CLB"
              xAxis={reportData.clubNames}
              yAxis={[reportData.pendingCounts, reportData.approvedCounts, reportData.rejectedCounts]}
              yLabel={['Pending', 'Approved', 'Rejected']}
              colors={['#fa8c16', '#52c41a', '#f5222d']}
              height={360}
            />
          </Card>
        </TabPane>
      </Tabs>

      <Modal title={clubEditing ? 'Chỉnh sửa CLB' : 'Thêm CLB'} open={clubModalVisible} onOk={handleClubSave} onCancel={() => setClubModalVisible(false)} okText="Lưu">
        <Form form={clubForm} layout="vertical" initialValues={{ active: true }}>
          <Form.Item name="avatar" label="URL ảnh đại diện" rules={[{ required: true, message: 'Vui lòng nhập URL ảnh' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="name" label="Tên CLB" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="founded" label="Ngày thành lập" rules={[{ required: true }]}> 
            <Input placeholder="YYYY-MM-DD" />
          </Form.Item>
          <Form.Item name="description" label="Mô tả (HTML)" rules={[{ required: true }]}> 
            <TextArea rows={4} />
          </Form.Item>
          <Form.Item name="leader" label="Chủ nhiệm CLB" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="active" label="Hoạt động" valuePropName="checked">
            <Switch checkedChildren="Có" unCheckedChildren="Không" />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title={regModalMode === 'view' ? 'Chi tiết đơn đăng ký' : regModalMode === 'edit' ? 'Chỉnh sửa đơn đăng ký' : 'Thêm đơn đăng ký'}
        open={regModalVisible}
        onOk={regModalMode === 'view' ? () => setRegModalVisible(false) : handleRegistrationSave}
        onCancel={() => setRegModalVisible(false)}
        okText={regModalMode === 'view' ? 'Đóng' : 'Lưu'}
      >
        <Form form={regForm} layout="vertical" disabled={regModalMode === 'view'}>
          <Form.Item name="fullName" label="Họ tên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true }, { type: 'email' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="SĐT" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="gender" label="Giới tính" rules={[{ required: true }]}> 
            <Select options={[{ label: 'Nam', value: 'Nam' }, { label: 'Nữ', value: 'Nữ' }, { label: 'Khác', value: 'Khác' }]} />
          </Form.Item>
          <Form.Item name="address" label="Địa chỉ" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="skills" label="Sở trường" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="clubId" label="Câu lạc bộ" rules={[{ required: true, message: 'Vui lòng chọn CLB' }]}> 
            <Select options={clubs.map((club) => ({ label: club.name, value: club.id }))} />
          </Form.Item>
          <Form.Item name="reason" label="Lý do đăng ký" rules={[{ required: true }]}>
            <TextArea rows={3} />
          </Form.Item>
          {regModalMode !== 'add' && (
            <Form.Item label="Trạng thái">
              <Text>{currentRegistration?.status}</Text>
            </Form.Item>
          )}
          {regModalMode !== 'add' && (
            <Form.Item label="Ghi chú từ chối">
              <Text>{currentRegistration?.comment || 'Không có'}</Text>
            </Form.Item>
          )}
        </Form>
      </Modal>

      <Modal title="Lịch sử thao tác" open={historyModalOpen} onOk={() => setHistoryModalOpen(false)} onCancel={() => setHistoryModalOpen(false)} okText="Đóng">
        <Space direction="vertical" style={{ width: '100%' }}>
          {historyLogs.length ? (
            historyLogs.map((item, index) => (
              <Card key={index} type="inner">
                <Text strong>{item.action}</Text> <Text type="secondary">{item.time}</Text>
                <Paragraph>{item.note}</Paragraph>
              </Card>
            ))
          ) : (
            <Text>Chưa có lịch sử.</Text>
          )}
        </Space>
      </Modal>

      <Modal title="Từ chối đơn đăng ký" open={rejectModalOpen} onOk={handleRejectConfirm} onCancel={() => setRejectModalOpen(false)} okText="Xác nhận" cancelText="Hủy">
        <Form layout="vertical">
          <Form.Item label="Lý do từ chối" required>
            <TextArea rows={4} value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} />
          </Form.Item>
        </Form>
      </Modal>

      <Modal title="Chuyển CLB cho thành viên" open={transferModalOpen} onOk={handleTransferMembers} onCancel={() => setTransferModalOpen(false)} okText="Chuyển">
        <Text>
          Chuyển {selectedMembers.length} thành viên sang CLB mới. Vui lòng chọn CLB muốn chuyển đến.
        </Text>
        <Form layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item label="CLB mới" required>
            <Select
              placeholder="Chọn CLB mới"
              options={clubs.map((club) => ({ label: club.name, value: club.id }))}
              value={transferClubId || undefined}
              onChange={(value) => setTransferClubId(value)}
            />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title={`Thành viên CLB ${viewMembersClub?.name || ''}`}
        open={viewMembersModalOpen}
        onOk={() => setViewMembersModalOpen(false)}
        onCancel={() => setViewMembersModalOpen(false)}
        okText="Đóng"
      >
        <Table
          rowKey="id"
          dataSource={registrations.filter((item) => item.clubId === viewMembersClub?.id && item.status === 'Approved')}
          pagination={false}
          columns={memberColumns}
        />
      </Modal>
    </Card>
  );
};

export default ClubManagement;
