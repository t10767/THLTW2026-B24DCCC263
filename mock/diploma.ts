import { Request, Response } from 'express';

const diplomaBooks = [
  {
    id: '1',
    year: 2023,
    currentSequenceNumber: 150,
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2023-12-31T23:59:59Z',
  },
  {
    id: '2',
    year: 2024,
    currentSequenceNumber: 200,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-12-31T23:59:59Z',
  },
];

const graduationDecisions = [
  {
    id: '1',
    decisionNumber: 'QD-2023-001',
    issueDate: '2023-06-15',
    summary: 'Quyết định tốt nghiệp đợt 1 năm 2023',
    diplomaBookId: '1',
    createdAt: '2023-06-15T00:00:00Z',
    updatedAt: '2023-06-15T00:00:00Z',
  },
  {
    id: '2',
    decisionNumber: 'QD-2023-002',
    issueDate: '2023-12-20',
    summary: 'Quyết định tốt nghiệp đợt 2 năm 2023',
    diplomaBookId: '1',
    createdAt: '2023-12-20T00:00:00Z',
    updatedAt: '2023-12-20T00:00:00Z',
  },
];

const diplomaFields = [
  {
    id: '1',
    name: 'Dân tộc',
    type: 'string',
    required: false,
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2023-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'Nơi sinh',
    type: 'string',
    required: false,
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2023-01-01T00:00:00Z',
  },
  {
    id: '3',
    name: 'Điểm trung bình',
    type: 'number',
    required: true,
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2023-01-01T00:00:00Z',
  },
  {
    id: '4',
    name: 'Ngày nhập học',
    type: 'date',
    required: true,
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2023-01-01T00:00:00Z',
  },
];

const diplomaInfos = [
  {
    id: '1',
    sequenceNumber: 1,
    diplomaNumber: 'VB2023001',
    studentId: 'SV001',
    fullName: 'Nguyễn Văn A',
    birthDate: '2000-01-01',
    graduationDecisionId: '1',
    additionalFields: {
      'Dân tộc': 'Kinh',
      'Nơi sinh': 'Hà Nội',
      'Điểm trung bình': 8.5,
      'Ngày nhập học': '2018-09-01',
    },
    createdAt: '2023-06-15T00:00:00Z',
    updatedAt: '2023-06-15T00:00:00Z',
  },
  {
    id: '2',
    sequenceNumber: 2,
    diplomaNumber: 'VB2023002',
    studentId: 'SV002',
    fullName: 'Trần Thị B',
    birthDate: '2000-02-02',
    graduationDecisionId: '1',
    additionalFields: {
      'Dân tộc': 'Kinh',
      'Nơi sinh': 'Hồ Chí Minh',
      'Điểm trung bình': 9.0,
      'Ngày nhập học': '2018-09-01',
    },
    createdAt: '2023-06-15T00:00:00Z',
    updatedAt: '2023-06-15T00:00:00Z',
  },
];

const searchStats = [
  {
    decisionId: '1',
    searchCount: 150,
  },
  {
    decisionId: '2',
    searchCount: 75,
  },
];

export default {
  'GET /api/diploma-books': (req: Request, res: Response) => {
    res.json({
      data: diplomaBooks,
    });
  },

  'POST /api/diploma-books': (req: Request, res: Response) => {
    const newBook = {
      id: Date.now().toString(),
      ...req.body,
      currentSequenceNumber: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    diplomaBooks.push(newBook);
    res.json({
      data: newBook,
    });
  },

  'PUT /api/diploma-books/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const index = diplomaBooks.findIndex(book => book.id === id);
    if (index !== -1) {
      diplomaBooks[index] = { ...diplomaBooks[index], ...req.body, updatedAt: new Date().toISOString() };
      res.json({
        data: diplomaBooks[index],
      });
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  },

  'DELETE /api/diploma-books/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const index = diplomaBooks.findIndex(book => book.id === id);
    if (index !== -1) {
      diplomaBooks.splice(index, 1);
      res.status(204).end();
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  },

  'GET /api/graduation-decisions': (req: Request, res: Response) => {
    res.json({
      data: graduationDecisions,
    });
  },

  'POST /api/graduation-decisions': (req: Request, res: Response) => {
    const newDecision = {
      id: Date.now().toString(),
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    graduationDecisions.push(newDecision);
    res.json({
      data: newDecision,
    });
  },

  'PUT /api/graduation-decisions/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const index = graduationDecisions.findIndex(decision => decision.id === id);
    if (index !== -1) {
      graduationDecisions[index] = { ...graduationDecisions[index], ...req.body, updatedAt: new Date().toISOString() };
      res.json({
        data: graduationDecisions[index],
      });
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  },

  'DELETE /api/graduation-decisions/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const index = graduationDecisions.findIndex(decision => decision.id === id);
    if (index !== -1) {
      graduationDecisions.splice(index, 1);
      res.status(204).end();
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  },

  'GET /api/diploma-fields': (req: Request, res: Response) => {
    res.json({
      data: diplomaFields,
    });
  },

  'POST /api/diploma-fields': (req: Request, res: Response) => {
    const newField = {
      id: Date.now().toString(),
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    diplomaFields.push(newField);
    res.json({
      data: newField,
    });
  },

  'PUT /api/diploma-fields/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const index = diplomaFields.findIndex(field => field.id === id);
    if (index !== -1) {
      diplomaFields[index] = { ...diplomaFields[index], ...req.body, updatedAt: new Date().toISOString() };
      res.json({
        data: diplomaFields[index],
      });
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  },

  'DELETE /api/diploma-fields/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const index = diplomaFields.findIndex(field => field.id === id);
    if (index !== -1) {
      diplomaFields.splice(index, 1);
      res.status(204).end();
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  },

  'GET /api/diploma-infos': (req: Request, res: Response) => {
    res.json({
      data: diplomaInfos,
    });
  },

  'POST /api/diploma-infos': (req: Request, res: Response) => {
    const { graduationDecisionId } = req.body;
    const decision = graduationDecisions.find(d => d.id === graduationDecisionId);
    const book = diplomaBooks.find(b => b.id === decision?.diplomaBookId);
    if (book) {
      book.currentSequenceNumber += 1;
      const newInfo = {
        id: Date.now().toString(),
        sequenceNumber: book.currentSequenceNumber,
        ...req.body,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      diplomaInfos.push(newInfo);
      res.json({
        data: newInfo,
      });
    } else {
      res.status(400).json({ error: 'Invalid graduation decision' });
    }
  },

  'PUT /api/diploma-infos/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const index = diplomaInfos.findIndex(info => info.id === id);
    if (index !== -1) {
      diplomaInfos[index] = { ...diplomaInfos[index], ...req.body, updatedAt: new Date().toISOString() };
      res.json({
        data: diplomaInfos[index],
      });
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  },

  'DELETE /api/diploma-infos/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const index = diplomaInfos.findIndex(info => info.id === id);
    if (index !== -1) {
      diplomaInfos.splice(index, 1);
      res.status(204).end();
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  },

  'GET /api/search-diplomas': (req: Request, res: Response) => {
    const params = req.query;
    const results: any[] = [];

    diplomaInfos.forEach(info => {
      let matchCount = 0;
      if (params.diplomaNumber && info.diplomaNumber === params.diplomaNumber) matchCount++;
      if (params.sequenceNumber && info.sequenceNumber.toString() === params.sequenceNumber) matchCount++;
      if (params.studentId && info.studentId === params.studentId) matchCount++;
      if (params.fullName && info.fullName === params.fullName) matchCount++;
      if (params.birthDate && info.birthDate === params.birthDate) matchCount++;

      if (matchCount >= 2) {
        const decision = graduationDecisions.find(d => d.id === info.graduationDecisionId);
        const book = diplomaBooks.find(b => b.id === decision?.diplomaBookId);
        if (decision && book) {
          results.push({
            diploma: info,
            decision,
            book,
          });
          // Ghi nhận lượt tra cứu
          const stat = searchStats.find(s => s.decisionId === decision.id);
          if (stat) {
            stat.searchCount++;
          }
        }
      }
    });

    res.json({
      data: results,
    });
  },

  'GET /api/search-stats': (req: Request, res: Response) => {
    res.json({
      data: searchStats,
    });
  },
};