import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { books } from './index.js';

const app = express();
app.use(express.json());

app.get('/books', (req, res) => {
    res.json(books);
});

app.get('/:id', (req, res) => {
    console.log("Requested ID:", req.params.id);
    const book = books.find(b => b.id === req.params.id);
    if(!book) return res.status(404).json({message:'book not found'});
    res.json(book);
});

app.post('/books', (req, res) => {
    const { title } = req.body;
    if (!title) return res.status(400).json({ message: 'Title is required' });
  
    const newBook = { id: uuidv4(), title };
    books.push(newBook);
    res.status(201).json(newBook);
  });

  app.patch('/:id', (req, res) => {
    const book = books.find(b => b.id === req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
  
    const { title } = req.body;
    if (title) book.title = title;
  
    res.json(book);
  });

  app.delete('/:id', (req, res) => {
    const index = books.findIndex(b => b.id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Book not found' });
  
    const deletedBook = books.splice(index, 1);
    res.json(deletedBook[0]);
  });
    

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
