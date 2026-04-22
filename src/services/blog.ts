import { request } from 'umi';

// API interfaces
export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImage: string;
  author: string;
  publishedAt: string;
  tags: string[];
  status: 'draft' | 'published';
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Tag {
  id: string;
  name: string;
  postCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface PostsResponse {
  data: Post[];
  total: number;
  page: number;
  limit: number;
}

export interface TagsResponse {
  data: Tag[];
  total: number;
}

// Blog Posts API
export async function getPosts(params?: {
  page?: number;
  limit?: number;
  search?: string;
  tags?: string;
}): Promise<PostsResponse> {
  return request('/api/blog/posts', {
    method: 'GET',
    params,
  });
}

export async function getPost(id: string): Promise<Post> {
  return request(`/api/blog/posts/${id}`, {
    method: 'GET',
  });
}

export async function createPost(data: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>): Promise<Post> {
  return request('/api/blog/posts', {
    method: 'POST',
    data,
  });
}

export async function updatePost(id: string, data: Partial<Post>): Promise<Post> {
  return request(`/api/blog/posts/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deletePost(id: string): Promise<void> {
  return request(`/api/blog/posts/${id}`, {
    method: 'DELETE',
  });
}

// Tags API
export async function getTags(): Promise<TagsResponse> {
  return request('/api/blog/tags', {
    method: 'GET',
  });
}

export async function getTag(id: string): Promise<Tag> {
  return request(`/api/blog/tags/${id}`, {
    method: 'GET',
  });
}

export async function createTag(data: Omit<Tag, 'id' | 'createdAt' | 'updatedAt'>): Promise<Tag> {
  return request('/api/blog/tags', {
    method: 'POST',
    data,
  });
}

export async function updateTag(id: string, data: Partial<Tag>): Promise<Tag> {
  return request(`/api/blog/tags/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteTag(id: string): Promise<void> {
  return request(`/api/blog/tags/${id}`, {
    method: 'DELETE',
  });
}

// Admin API (for management pages)
export async function getAdminPosts(params?: {
  page?: number;
  limit?: number;
  search?: string;
}): Promise<PostsResponse> {
  return request('/api/admin/blog/posts', {
    method: 'GET',
    params,
  });
}

export async function getAdminTags(): Promise<TagsResponse> {
  return request('/api/admin/blog/tags', {
    method: 'GET',
  });
}