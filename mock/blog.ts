import { Request, Response } from 'express';

// Mock data
let posts = [
  {
    id: '1',
    title: 'Chào mừng đến với Blog Cá nhân',
    content: `# Chào mừng đến với Blog Cá nhân

Đây là bài viết đầu tiên trên blog của tôi. Blog này được xây dựng bằng React, TypeScript và Ant Design.

## Tính năng chính

- **Viết bài**: Tạo và chỉnh sửa bài viết với Markdown
- **Quản lý thẻ**: Phân loại bài viết theo thẻ
- **Tìm kiếm**: Tìm kiếm bài viết nhanh chóng
- **Responsive**: Hoạt động tốt trên mọi thiết bị

## Công nghệ sử dụng

\`\`\`javascript
const technologies = [
  'React 17',
  'TypeScript',
  'Ant Design',
  'UmiJS',
  'React Markdown',
  'LESS CSS'
];
\`\`\`

> "Viết code là nghệ thuật, viết blog là cách chia sẻ kiến thức."

*Hẹn gặp lại trong những bài viết tiếp theo!*`,
    author: 'Admin',
    publishedAt: '2024-01-15',
    viewCount: 1250,
    tags: ['welcome', 'introduction', 'react'],
    coverImage: 'https://picsum.photos/800/400?random=1',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    title: 'Hướng dẫn sử dụng React Hooks',
    content: `# Hướng dẫn sử dụng React Hooks

React Hooks là một tính năng mới từ React 16.8 cho phép bạn sử dụng state và các tính năng khác của React mà không cần viết class.

## useState Hook

\`\`\`javascript
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Bạn đã click {count} lần</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

## useEffect Hook

\`\`\`javascript
import React, { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`You clicked \${count} times\`;
  }, [count]);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

## Lợi ích của Hooks

- Giảm code boilerplate
- Tái sử dụng logic giữa các components
- Code dễ đọc và hiểu hơn
- Performance tốt hơn

*Hooks đã thay đổi cách chúng ta viết React components!*`,
    author: 'Admin',
    publishedAt: '2024-01-20',
    viewCount: 890,
    tags: ['react', 'hooks', 'javascript'],
    coverImage: 'https://picsum.photos/800/400?random=2',
    createdAt: '2024-01-20T14:30:00Z',
    updatedAt: '2024-01-20T14:30:00Z',
  },
  {
    id: '3',
    title: 'TypeScript cho người mới bắt đầu',
    content: `# TypeScript cho người mới bắt đầu

TypeScript là một superset của JavaScript thêm type checking tĩnh vào ngôn ngữ.

## Cài đặt TypeScript

\`\`\`bash
npm install -g typescript
\`\`\`

## Basic Types

\`\`\`typescript
// Primitive types
let name: string = "John";
let age: number = 25;
let isStudent: boolean = true;

// Array
let numbers: number[] = [1, 2, 3];
let names: Array<string> = ["John", "Jane"];

// Object
interface Person {
  name: string;
  age: number;
}

let person: Person = {
  name: "John",
  age: 25
};
\`\`\`

## Functions

\`\`\`typescript
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}

const greetArrow = (name: string): string => {
  return \`Hello, \${name}!\`;
};
\`\`\`

## Generics

\`\`\`typescript
function identity<T>(arg: T): T {
  return arg;
}

let output = identity<string>("myString");
\`\`\`

## Lợi ích của TypeScript

- Phát hiện lỗi sớm
- IntelliSense tốt hơn
- Code dễ maintain
- Refactoring an toàn hơn

*Bắt đầu với TypeScript ngay hôm nay!*`,
    author: 'Admin',
    publishedAt: '2024-01-25',
    viewCount: 654,
    tags: ['typescript', 'javascript', 'programming'],
    coverImage: 'https://picsum.photos/800/400?random=3',
    createdAt: '2024-01-25T16:45:00Z',
    updatedAt: '2024-01-25T16:45:00Z',
  },
  {
    id: '4',
    title: 'CSS Grid Layout hoàn chỉnh',
    content: `# CSS Grid Layout hoàn chỉnh

CSS Grid Layout là một hệ thống layout hai chiều mạnh mẽ cho web.

## Grid Container

\`\`\`css
.container {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  grid-template-rows: 100px 200px;
  gap: 20px;
}
\`\`\`

## Grid Items

\`\`\`css
.item1 {
  grid-column: 1 / 3;
  grid-row: 1;
}

.item2 {
  grid-column: 3;
  grid-row: 1 / 3;
}
\`\`\`

## Grid Template Areas

\`\`\`css
.container {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
  grid-template-rows: 80px 1fr 60px;
  grid-template-columns: 200px 1fr 1fr;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }
\`\`\`

## Auto-fit và Auto-fill

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}
\`\`\`

## Grid Properties hữu ích

- \`justify-items\`: Căn ngang các items
- \`align-items\`: Căn dọc các items
- \`justify-content\`: Căn container theo chiều ngang
- \`align-content\`: Căn container theo chiều dọc
- \`grid-auto-flow\`: Kiểm soát cách items tự động đặt

*CSS Grid làm layout trở nên dễ dàng!*`,
    author: 'Admin',
    publishedAt: '2024-02-01',
    viewCount: 432,
    tags: ['css', 'grid', 'layout', 'frontend'],
    coverImage: 'https://picsum.photos/800/400?random=4',
    createdAt: '2024-02-01T11:20:00Z',
    updatedAt: '2024-02-01T11:20:00Z',
  },
  {
    id: '5',
    title: 'Node.js và Express.js cơ bản',
    content: `# Node.js và Express.js cơ bản

Node.js là runtime JavaScript phía server, Express.js là framework web phổ biến nhất cho Node.js.

## Cài đặt

\`\`\`bash
npm init -y
npm install express
\`\`\`

## Basic Server

\`\`\`javascript
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(\`Server running at http://localhost:\${port}\`);
});
\`\`\`

## Routing

\`\`\`javascript
// GET route
app.get('/users', (req, res) => {
  res.json({ users: [] });
});

// POST route
app.post('/users', (req, res) => {
  const user = req.body;
  // Save user logic
  res.status(201).json(user);
});

// Route parameters
app.get('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ id: userId });
});
\`\`\`

## Middleware

\`\`\`javascript
// Logger middleware
app.use((req, res, next) => {
  console.log(\`\${req.method} \${req.path}\`);
  next();
});

// JSON parsing middleware
app.use(express.json());

// Static files middleware
app.use(express.static('public'));
\`\`\`

## Error Handling

\`\`\`javascript
// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});
\`\`\`

*Bắt đầu xây dựng API với Express.js!*`,
    author: 'Admin',
    publishedAt: '2024-02-05',
    viewCount: 567,
    tags: ['nodejs', 'express', 'backend', 'javascript'],
    coverImage: 'https://picsum.photos/800/400?random=5',
    createdAt: '2024-02-05T13:15:00Z',
    updatedAt: '2024-02-05T13:15:00Z',
  },
];

let tags = [
  { id: '1', name: 'react', postCount: 2, createdAt: '2024-01-15T10:00:00Z', updatedAt: '2024-01-15T10:00:00Z' },
  { id: '2', name: 'javascript', postCount: 3, createdAt: '2024-01-15T10:00:00Z', updatedAt: '2024-01-15T10:00:00Z' },
  { id: '3', name: 'typescript', postCount: 1, createdAt: '2024-01-20T14:30:00Z', updatedAt: '2024-01-20T14:30:00Z' },
  { id: '4', name: 'hooks', postCount: 1, createdAt: '2024-01-20T14:30:00Z', updatedAt: '2024-01-20T14:30:00Z' },
  { id: '5', name: 'programming', postCount: 1, createdAt: '2024-01-25T16:45:00Z', updatedAt: '2024-01-25T16:45:00Z' },
  { id: '6', name: 'css', postCount: 1, createdAt: '2024-02-01T11:20:00Z', updatedAt: '2024-02-01T11:20:00Z' },
  { id: '7', name: 'grid', postCount: 1, createdAt: '2024-02-01T11:20:00Z', updatedAt: '2024-02-01T11:20:00Z' },
  { id: '8', name: 'layout', postCount: 1, createdAt: '2024-02-01T11:20:00Z', updatedAt: '2024-02-01T11:20:00Z' },
  { id: '9', name: 'frontend', postCount: 1, createdAt: '2024-02-01T11:20:00Z', updatedAt: '2024-02-01T11:20:00Z' },
  { id: '10', name: 'nodejs', postCount: 1, createdAt: '2024-02-05T13:15:00Z', updatedAt: '2024-02-05T13:15:00Z' },
  { id: '11', name: 'express', postCount: 1, createdAt: '2024-02-05T13:15:00Z', updatedAt: '2024-02-05T13:15:00Z' },
  { id: '12', name: 'backend', postCount: 1, createdAt: '2024-02-05T13:15:00Z', updatedAt: '2024-02-05T13:15:00Z' },
  { id: '13', name: 'welcome', postCount: 1, createdAt: '2024-01-15T10:00:00Z', updatedAt: '2024-01-15T10:00:00Z' },
  { id: '14', name: 'introduction', postCount: 1, createdAt: '2024-01-15T10:00:00Z', updatedAt: '2024-01-15T10:00:00Z' },
];

// Helper functions
function filterPosts(posts: any[], search?: string, tags?: string) {
  let filtered = [...posts];

  if (search) {
    filtered = filtered.filter(post =>
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.content.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (tags) {
    const tagArray = tags.split(',');
    filtered = filtered.filter(post =>
      tagArray.some(tag => post.tags.includes(tag))
    );
  }

  return filtered;
}

// Mock API endpoints
export default {
  // Blog Posts API
  'GET /api/blog/posts': (req: Request, res: Response) => {
    const { page = 1, limit = 9, search, tags: tagFilter } = req.query;
    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);

    let filteredPosts = filterPosts(posts, search as string, tagFilter as string);
    const total = filteredPosts.length;
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

    res.json({
      data: paginatedPosts,
      total,
      page: pageNum,
      limit: limitNum,
    });
  },

  'GET /api/blog/posts/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const post = posts.find(p => p.id === id);

    if (post) {
      // Increment view count
      post.viewCount += 1;
      res.json(post);
    } else {
      res.status(404).json({ error: 'Post not found' });
    }
  },

  'POST /api/blog/posts': (req: Request, res: Response) => {
    const newPost = {
      id: String(posts.length + 1),
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    posts.push(newPost);
    res.status(201).json(newPost);
  },

  'PUT /api/blog/posts/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const index = posts.findIndex(p => p.id === id);

    if (index !== -1) {
      posts[index] = {
        ...posts[index],
        ...req.body,
        updatedAt: new Date().toISOString(),
      };
      res.json(posts[index]);
    } else {
      res.status(404).json({ error: 'Post not found' });
    }
  },

  'DELETE /api/blog/posts/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const index = posts.findIndex(p => p.id === id);

    if (index !== -1) {
      posts.splice(index, 1);
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Post not found' });
    }
  },

  // Tags API
  'GET /api/blog/tags': (req: Request, res: Response) => {
    res.json({
      data: tags,
      total: tags.length,
    });
  },

  'GET /api/blog/tags/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const tag = tags.find(t => t.id === id);

    if (tag) {
      res.json(tag);
    } else {
      res.status(404).json({ error: 'Tag not found' });
    }
  },

  'POST /api/blog/tags': (req: Request, res: Response) => {
    const newTag = {
      id: String(tags.length + 1),
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    tags.push(newTag);
    res.status(201).json(newTag);
  },

  'PUT /api/blog/tags/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const index = tags.findIndex(t => t.id === id);

    if (index !== -1) {
      tags[index] = {
        ...tags[index],
        ...req.body,
        updatedAt: new Date().toISOString(),
      };
      res.json(tags[index]);
    } else {
      res.status(404).json({ error: 'Tag not found' });
    }
  },

  'DELETE /api/blog/tags/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const index = tags.findIndex(t => t.id === id);

    if (index !== -1) {
      tags.splice(index, 1);
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Tag not found' });
    }
  },

  // Admin API
  'GET /api/admin/blog/posts': (req: Request, res: Response) => {
    const { page = 1, limit = 10, search } = req.query;
    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);

    let filteredPosts = posts;
    if (search) {
      filteredPosts = posts.filter(post =>
        post.title.toLowerCase().includes((search as string).toLowerCase()) ||
        post.content.toLowerCase().includes((search as string).toLowerCase())
      );
    }

    const total = filteredPosts.length;
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

    res.json({
      data: paginatedPosts,
      total,
      page: pageNum,
      limit: limitNum,
    });
  },

  'GET /api/admin/blog/tags': (req: Request, res: Response) => {
    res.json({
      data: tags,
      total: tags.length,
    });
  },
};