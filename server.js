const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let nextId = 4;
let expenses = [
  { id: 1, title: 'Team Lunch', amount: 14.50, category: 'Food' },
  { id: 2, title: 'Metro Day Pass', amount: 5.00, category: 'Transport' },
  { id: 3, title: 'Office Notebook', amount: 8.25, category: 'Other' }
];

app.get('/api/expenses', (req, res) => {
  res.json(expenses);
});

app.post('/api/expenses', (req, res) => {
  const { title, amount, category } = req.body;
  const parsedAmount = Number(amount);

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required.' });
  }
  if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
    return res.status(400).json({ error: 'Amount must be greater than 0.' });
  }

  const newExpense = {
    id: nextId++,
    title: title.trim(),
    amount: Math.round(parsedAmount * 100) / 100,
    category: category || 'Other'
  };

  expenses.push(newExpense);
  res.status(201).json(newExpense);
});

app.delete('/api/expenses/:id', (req, res) => {
  const id = Number(req.params.id);
  const initialLength = expenses.length;
  expenses = expenses.filter((item) => item.id !== id);

  if (expenses.length === initialLength) {
    return res.status(404).json({ error: 'Expense not found.' });
  }

  res.status(204).send();
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Expense Tracker running at http://localhost:${PORT}`);
});