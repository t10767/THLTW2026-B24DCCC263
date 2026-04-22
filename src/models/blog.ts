// src/models/blog.ts

export interface Tag {
  id: string;
  name: string;
  postCount: number;
}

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
