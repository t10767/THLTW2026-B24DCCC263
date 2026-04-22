import React, { useState, useEffect } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  message,
  Popconfirm,
  Space,
  Tag,
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { getAdminPosts, createPost, updatePost, deletePost, getAdminTags } from '../../services/blog';
import { Post, Tag as TagType } from '../../models/blog';
import styles from './manage.less';

const { Option } = Select;
const { TextArea } = Input;

const ManagePosts: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [tags, setTags] = useState<TagType[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [form] = Form.useForm();

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await getAdminPosts();
      setPosts(response.data);
    } catch (error) {
      message.error('Không thể tải danh sách bài viết');
    } finally {
      setLoading(false);
    }
  };

  const fetchTags = async () => {
    try {
      const response = await getAdminTags();
      setTags(response.data);
    } catch (error) {
      console.error('Không thể tải danh sách thẻ', error);
    }
  };

  useEffect(() => {
    fetchPosts();
    fetchTags();
  }, []);

  const handleAdd = () => {
    setEditingPost(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    form.setFieldsValue({
      ...post,
      tags: post.tags,
    });
    setModalVisible(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await deletePost(id);
      message.success('Xóa bài viết thành công');
      fetchPosts();
    } catch (error) {
      message.error('Không thể xóa bài viết');
    }
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      if (editingPost) {
        await updatePost(editingPost.id, values);
        message.success('Cập nhật bài viết thành công');
      } else {
        await createPost(values);
        message.success('Thêm bài viết thành công');
      }
      setModalVisible(false);
      fetchPosts();
    } catch (error) {
      message.error('Có lỗi xảy ra');
    }
  };

  const columns = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true,
    },
    {
      title: 'Tác giả',
      dataIndex: 'author',
      key: 'author',
    },
    {
      title: 'Thẻ',
      dataIndex: 'tags',
      key: 'tags',
      render: (tags: string[]) => (
        <>
          {tags.slice(0, 2).map(tag => (
            <Tag key={tag}>{tag}</Tag>
          ))}
          {tags.length > 2 && <Tag>+{tags.length - 2}</Tag>}
        </>
      ),
    },
    {
      title: 'Lượt xem',
      dataIndex: 'viewCount',
      key: 'viewCount',
      sorter: (a: Post, b: Post) => a.viewCount - b.viewCount,
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: Post) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            size="small"
          >
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc muốn xóa bài viết này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Có"
            cancelText="Không"
          >
            <Button
              icon={<DeleteOutlined />}
              danger
              size="small"
            >
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className={styles.managePosts}>
      <div className={styles.header}>
        <h2>Quản lý bài viết</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          Thêm bài viết
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={posts}
        rowKey="id"
        loading={loading}
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} của ${total} bài viết`,
        }}
      />

      <Modal
        title={editingPost ? 'Sửa bài viết' : 'Thêm bài viết'}
        open={modalVisible}
        onOk={handleModalOk}
        onCancel={() => setModalVisible(false)}
        width={800}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="Tiêu đề"
            rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="content"
            label="Nội dung"
            rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}
          >
            <TextArea rows={6} />
          </Form.Item>
          <Form.Item
            name="author"
            label="Tác giả"
            rules={[{ required: true, message: 'Vui lòng nhập tác giả' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="coverImage"
            label="Ảnh bìa (URL)"
          >
            <Input placeholder="https://example.com/image.jpg" />
          </Form.Item>
          <Form.Item
            name="tags"
            label="Thẻ"
          >
            <Select
              mode="multiple"
              placeholder="Chọn thẻ"
              style={{ width: '100%' }}
            >
              {tags.map(tag => (
                <Option key={tag.id} value={tag.name}>{tag.name}</Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ManagePosts;