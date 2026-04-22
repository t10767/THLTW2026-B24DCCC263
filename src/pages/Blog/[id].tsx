import React, { useState, useEffect } from 'react';
import { Card, Button, Tag, Spin, message, Row, Col } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { history, useParams } from 'umi';
import ReactMarkdown from 'react-markdown';
import { getPost, getPosts } from '../../services/blog';
import { Post } from '../../models/blog';
import styles from './detail.less';

const BlogDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchPost(id);
    }
  }, [id]);

  const fetchPost = async (postId: string) => {
    setLoading(true);
    try {
      const response = await getPost(postId);
      setPost(response as any);

      // Fetch related posts (same tags, exclude current)
      if (response.tags.length > 0) {
        const relatedResponse = await getPosts({ limit: 3 });
        const related = relatedResponse.data.filter(p =>
          p.id !== postId &&
          p.tags.some(tag => response.tags.includes(tag))
        );
        setRelatedPosts(related.slice(0, 3) as any);
      }
    } catch (error) {
      message.error('Không thể tải bài viết');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    history.push('/blog');
  };

  const handleRelatedClick = (relatedPost: Post) => {
    history.push(`/blog/${relatedPost.id}`);
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!post) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Không tìm thấy bài viết</h2>
        <Button onClick={handleBack}>Quay lại</Button>
      </div>
    );
  }

  return (
    <div className={styles.blogDetail}>
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={handleBack}
        style={{ marginBottom: 20 }}
      >
        Quay lại danh sách
      </Button>

      <Card>
        <div className={styles.postHeader}>
          <h1>{post.title}</h1>
          <div className={styles.postMeta}>
            <span>Tác giả: {post.author}</span>
            <span>Ngày đăng: {post.publishedAt}</span>
            <span>Lượt xem: {post.viewCount}</span>
          </div>
          <div className={styles.tags}>
            {post.tags.map(tag => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </div>

        {post.coverImage && (
          <img
            alt={post.title}
            src={post.coverImage}
            className={styles.coverImage}
          />
        )}

        <div className={styles.postContent}>
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </Card>

      {relatedPosts.length > 0 && (
        <Card title="Bài viết liên quan" style={{ marginTop: 20 }}>
          <Row gutter={[16, 16]}>
            {relatedPosts.map(relatedPost => (
              <Col key={relatedPost.id} xs={24} sm={8}>
                <Card
                  hoverable
                  cover={<img alt={relatedPost.title} src={relatedPost.coverImage} />}
                  onClick={() => handleRelatedClick(relatedPost)}
                  size="small"
                >
                  <Card.Meta title={relatedPost.title} />
                </Card>
              </Col>
            ))}
          </Row>
        </Card>
      )}
    </div>
  );
};

export default BlogDetail;