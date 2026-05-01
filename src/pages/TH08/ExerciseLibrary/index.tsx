import React, { useState } from 'react';
import {
  Card,
  Row,
  Col,
  Input,
  Select,
  Tag,
  Button,
  Modal,
  Form,
  InputNumber,
  Space,
  Popconfirm,
  message,
  Empty,
} from 'antd';
import {
  SearchOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
} from '@ant-design/icons';
import { Exercise } from '@/models/fitness';
import { useFitnessExercises } from '@/hooks/useFitness';
import styles from './exercise-library.less';

export default function ExerciseLibrary() {
  const { exercises, addExercise, updateExercise, deleteExercise } = useFitnessExercises();
  const [searchText, setSearchText] = useState('');
  const [filterMuscleGroup, setFilterMuscleGroup] = useState<string | null>(null);
  const [filterDifficulty, setFilterDifficulty] = useState<string | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [form] = Form.useForm();

  const handleAddClick = () => {
    setEditingExercise(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditClick = (exercise: Exercise) => {
    setEditingExercise(exercise);
    form.setFieldsValue({
      name: exercise.name,
      muscleGroup: exercise.muscleGroup,
      difficulty: exercise.difficulty,
      description: exercise.description,
      caloriesPerHour: exercise.caloriesPerHour,
      instructions: exercise.instructions,
    });
    setIsModalVisible(true);
  };

  const handleDeleteClick = (id: string) => {
    deleteExercise(id);
    message.success('Xóa bài tập thành công');
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const newExercise: Exercise = {
        id: editingExercise?.id || `ex-${Date.now()}`,
        name: values.name,
        muscleGroup: values.muscleGroup,
        difficulty: values.difficulty,
        description: values.description,
        caloriesPerHour: values.caloriesPerHour,
        instructions: values.instructions,
      };

      if (editingExercise) {
        updateExercise(newExercise);
        message.success('Cập nhật bài tập thành công');
      } else {
        addExercise(newExercise);
        message.success('Thêm bài tập thành công');
      }

      setIsModalVisible(false);
      form.resetFields();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const handleViewDetails = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    setIsDetailModalVisible(true);
  };

  // Filter exercises
  let filteredExercises = exercises.filter((exercise) => {
    const matchesSearch =
      !searchText ||
      exercise.name.toLowerCase().includes(searchText.toLowerCase()) ||
      exercise.description.toLowerCase().includes(searchText.toLowerCase());

    const matchesMuscleGroup = !filterMuscleGroup || exercise.muscleGroup === filterMuscleGroup;

    const matchesDifficulty = !filterDifficulty || exercise.difficulty === filterDifficulty;

    return matchesSearch && matchesMuscleGroup && matchesDifficulty;
  });

  const getDifficultyColor = (difficulty: string) => {
    const colors: Record<string, string> = {
      Easy: 'green',
      Medium: 'gold',
      Hard: 'red',
    };
    return colors[difficulty] || 'default';
  };

  const getDifficultyText = (difficulty: string) => {
    const texts: Record<string, string> = {
      Easy: 'Dễ',
      Medium: 'Trung bình',
      Hard: 'Khó',
    };
    return texts[difficulty] || difficulty;
  };

  return (
    <div className={styles.exerciseLibrary}>
      {/* Header Card with Title and Add Button */}
      <Card className={styles.headerCard}>
        <Row justify="space-between" align="middle">
          <Col>
            <h2>Thư viện bài tập</h2>
          </Col>
          <Col>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAddClick}
              size="large"
            >
              Thêm bài tập
            </Button>
          </Col>
        </Row>
      </Card>

      {/* Filter Card */}
      <Card className={styles.filterCard}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={8}>
            <Input
              placeholder="Tìm kiếm bài tập..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} lg={8}>
            <Select
              placeholder="Lọc theo nhóm cơ"
              allowClear
              value={filterMuscleGroup}
              onChange={(value) => setFilterMuscleGroup(value)}
              options={[
                { label: 'Ngực', value: 'Chest' },
                { label: 'Lưng', value: 'Back' },
                { label: 'Chân', value: 'Legs' },
                { label: 'Vai', value: 'Shoulders' },
                { label: 'Cánh tay', value: 'Arms' },
                { label: 'Co lõm', value: 'Core' },
                { label: 'Toàn thân', value: 'Full Body' },
              ]}
            />
          </Col>
          <Col xs={24} sm={12} lg={8}>
            <Select
              placeholder="Lọc theo mức độ khó"
              allowClear
              value={filterDifficulty}
              onChange={(value) => setFilterDifficulty(value)}
              options={[
                { label: 'Dễ', value: 'Easy' },
                { label: 'Trung bình', value: 'Medium' },
                { label: 'Khó', value: 'Hard' },
              ]}
            />
          </Col>
        </Row>
      </Card>

      {/* Exercises Grid */}
      {filteredExercises.length > 0 ? (
        <Row gutter={[16, 16]}>
          {filteredExercises.map((exercise) => (
            <Col xs={24} sm={12} lg={8} key={exercise.id}>
              <Card
                className={styles.exerciseCard}
                hoverable
                onClick={() => handleViewDetails(exercise)}
              >
                <div className={styles.cardContent}>
                  <h3 className={styles.exerciseName}>{exercise.name}</h3>

                  <div className={styles.tags}>
                    <Tag color="blue">{exercise.muscleGroup}</Tag>
                    <Tag color={getDifficultyColor(exercise.difficulty)}>
                      {getDifficultyText(exercise.difficulty)}
                    </Tag>
                  </div>

                  <p className={styles.description}>{exercise.description}</p>

                  <div className={styles.calories}>
                    <span className={styles.label}>Calo / giờ:</span>
                    <strong>{exercise.caloriesPerHour}</strong>
                  </div>

                  <div className={styles.actions} onClick={(e) => e.stopPropagation()}>
                    <Space>
                      <Button
                        type="primary"
                        size="small"
                        icon={<EditOutlined />}
                        onClick={() => handleEditClick(exercise)}
                      />
                      <Popconfirm
                        title="Xác nhận xóa"
                        description="Bạn có chắc chắn muốn xóa bài tập này?"
                        onConfirm={() => handleDeleteClick(exercise.id)}
                        okText="Xóa"
                        cancelText="Hủy"
                      >
                        <Button
                          type="primary"
                          danger
                          size="small"
                          icon={<DeleteOutlined />}
                        />
                      </Popconfirm>
                    </Space>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <Card>
          <Empty
            description="Không tìm thấy bài tập"
            style={{ marginTop: 48, marginBottom: 48 }}
          />
        </Card>
      )}

      {/* Add/Edit Modal */}
      <Modal
        title={editingExercise ? 'Sửa bài tập' : 'Thêm bài tập mới'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
        }}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="Tên bài tập"
            name="name"
            rules={[{ required: true, message: 'Vui lòng nhập tên bài tập' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Nhóm cơ tác động"
            name="muscleGroup"
            rules={[{ required: true, message: 'Vui lòng chọn nhóm cơ' }]}
          >
            <Select
              options={[
                { label: 'Ngực', value: 'Chest' },
                { label: 'Lưng', value: 'Back' },
                { label: 'Chân', value: 'Legs' },
                { label: 'Vai', value: 'Shoulders' },
                { label: 'Cánh tay', value: 'Arms' },
                { label: 'Co lõm', value: 'Core' },
                { label: 'Toàn thân', value: 'Full Body' },
              ]}
            />
          </Form.Item>

          <Form.Item
            label="Mức độ khó"
            name="difficulty"
            rules={[{ required: true, message: 'Vui lòng chọn mức độ khó' }]}
          >
            <Select
              options={[
                { label: 'Dễ', value: 'Easy' },
                { label: 'Trung bình', value: 'Medium' },
                { label: 'Khó', value: 'Hard' },
              ]}
            />
          </Form.Item>

          <Form.Item
            label="Mô tả ngắn"
            name="description"
            rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}
          >
            <Input.TextArea rows={2} />
          </Form.Item>

          <Form.Item
            label="Calo đốt / giờ"
            name="caloriesPerHour"
            rules={[{ required: true, message: 'Vui lòng nhập calo' }]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            label="Hướng dẫn chi tiết"
            name="instructions"
            rules={[{ required: true, message: 'Vui lòng nhập hướng dẫn' }]}
          >
            <Input.TextArea rows={4} />
          </Form.Item>
        </Form>
      </Modal>

      {/* Detail Modal */}
      {selectedExercise && (
        <Modal
          title={selectedExercise.name}
          open={isDetailModalVisible}
          onCancel={() => setIsDetailModalVisible(false)}
          footer={[
            <Button key="close" onClick={() => setIsDetailModalVisible(false)}>
              Đóng
            </Button>,
          ]}
          width={600}
        >
          <div className={styles.detailContent}>
            <div className={styles.detailTags}>
              <Tag color="blue">{selectedExercise.muscleGroup}</Tag>
              <Tag color={getDifficultyColor(selectedExercise.difficulty)}>
                {getDifficultyText(selectedExercise.difficulty)}
              </Tag>
            </div>

            <div className={styles.detailSection}>
              <h4>Mô tả</h4>
              <p>{selectedExercise.description}</p>
            </div>

            <div className={styles.detailSection}>
              <h4>Calo đốt / giờ</h4>
              <p>
                <strong>{selectedExercise.caloriesPerHour} kcal</strong>
              </p>
            </div>

            <div className={styles.detailSection}>
              <h4>Hướng dẫn chi tiết</h4>
              <p style={{ whiteSpace: 'pre-wrap' }}>
                {selectedExercise.instructions}
              </p>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
