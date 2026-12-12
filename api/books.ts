import booksData from '../data/books.json';

export default function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    return res.status(200).json(booksData);
  }

  if (req.method === 'POST') {
    const newBook = req.body || {};
    return res.status(201).json(newBook);
  }

  if (req.method === 'PUT' || req.method === 'PATCH') {
    const updatedBook = req.body || {};
    return res.status(200).json(updatedBook);
  }

  if (req.method === 'DELETE') {
    return res.status(200).json({ success: true });
  }

  return res.status(200).json(booksData);
}
