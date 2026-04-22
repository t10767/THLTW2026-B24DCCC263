import React, { useState, useEffect } from 'react';
import { Card, Input, Select, Button, Row, Col, Pagination, Tag, Spin, message } from 'antd';
import { SearchOutlined, FilterOutlined } from '@ant-design/icons';
import { history } from 'umi';
import { getPosts } from '../../services/blog';
import { Post } from '../../models/blog';
import styles from './index.less';

const { Option } = Select;
const { Meta } = Card;

const BlogIndex: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [allTags, setAllTags] = useState<string[]>([]);

  const pageSize = 9;

  useEffect(() => {
    fetchPosts();
  }, [currentPage, searchText, selectedTags]);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const params: any = {
        page: currentPage,
        limit: pageSize,
      };

      if (searchText) {
        params.search = searchText;
      }

      if (selectedTags.length > 0) {
        params.tags = selectedTags.join(',');
      }

      const response = await getPosts(params);
      setPosts(response.data);
      setTotal(response.total);

      // Extract all unique tags
      const tags = new Set<string>();
      response.data.forEach((post: Post) => {
        post.tags.forEach(tag => tags.add(tag));
      });
      setAllTags(Array.from(tags));
    } catch (error) {
      message.error('Không thể tải danh sách bài viết');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (value: string) => {
    setSearchText(value);
    setCurrentPage(1);
  };

  const handleTagFilter = (tags: string[]) => {
    setSelectedTags(tags);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePostClick = (post: Post) => {
    history.push(`/blog/${post.id}`);
  };

  const handleManagePosts = () => {
    history.push('/blog/manage-posts');
  };

  const handleManageTags = () => {
    history.push('/blog/manage-tags');
  };

  const handleAbout = () => {
    history.push('/blog/about');
  };

  return (
    <div className={styles.blogIndex}>
      <div className={styles.header}>
        <h1>Blog Cá Nhân</h1>
        <div className={styles.actions}>
          <Button onClick={handleAbout}>Giới thiệu</Button>
          <Button onClick={handleManagePosts}>Quản lý bài viết</Button>
          <Button onClick={handleManageTags}>Quản lý thẻ</Button>
        </div>
      </div>

      <div className={styles.filters}>
        <Row gutter={16}>
          <Col xs={24} sm={12} md={8}>
            <Input
              placeholder="Tìm kiếm bài viết..."
              prefix={<SearchOutlined />}
              onPressEnter={(e) => handleSearch((e.target as HTMLInputElement).value)}
              onChange={(e) => setSearchText(e.target.value)}
              value={searchText}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Select
              mode="multiple"
              placeholder="Lọc theo thẻ"
              style={{ width: '100%' }}
              onChange={handleTagFilter}
              value={selectedTags}
              allowClear
            >
              {allTags.map(tag => (
                <Option key={tag} value={tag}>{tag}</Option>
              ))}
            </Select>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Button
              icon={<FilterOutlined />}
              onClick={() => {
                setSearchText('');
                setSelectedTags([]);
                setCurrentPage(1);
              }}
            >
              Xóa bộ lọc
            </Button>
          </Col>
        </Row>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <Spin size="large" />
        </div>
      ) : (
        <>
          <Row gutter={[16, 16]}>
            {posts.map(post => (
              <Col key={post.id} xs={24} sm={12} md={8}>
                <Card
                  hoverable
                  cover={
                    post.coverImage ? (
                      <img alt={post.title} src={post.coverImage} style={{ height: 200, objectFit: 'cover' }} />
                    ) : (
                      <div style={{ height: 200, background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ color: '#999' }}>Không có ảnh</span>
                      </div>
                    )
                  }
                  onClick={() => handlePostClick(post)}
                  style={{ height: '100%' }}
                >
                  <Meta
                    title={post.title}
                    description={
                      <div>
                        <p style={{ margin: '8px 0', color: '#666' }}>
                          {post.content.substring(0, 100)}...
                        </p>
                        <div style={{ marginTop: 8 }}>
                          {post.tags.slice(0, 3).map(tag => (
                            <Tag key={tag}>{tag}</Tag>
                          ))}
                          {post.tags.length > 3 && <Tag>+{post.tags.length - 3}</Tag>}
                        </div>
                        <div style={{ marginTop: 8, fontSize: '12px', color: '#999' }}>
                          {post.author} • {post.publishedAt} • {post.viewCount} lượt xem
                        </div>
                      </div>
                    }
                  />
                </Card>
              </Col>
            ))}
          </Row>

          {posts.length === 0 && !loading && (
            <div style={{ textAlign: 'center', padding: '50px' }}>
              <h3>Không tìm thấy bài viết nào</h3>
              <p>Vui lòng thử lại với từ khóa khác hoặc xóa bộ lọc.</p>
            </div>
          )}

          {total > pageSize && (
            <div style={{ textAlign: 'center', marginTop: 32 }}>
              <Pagination
                current={currentPage}
                total={total}
                pageSize={pageSize}
                onChange={handlePageChange}
                showSizeChanger={false}
                showQuickJumper
                showTotal={(total, range) =>
                  `${range[0]}-${range[1]} của ${total} bài viết`
                }
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BlogIndex;