const form = document.getElementById('expense-form');
const titleInput = document.getElementById('title');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const errorMsg = document.getElementById('error-msg');
const expenseList = document.getElementById('expense-list');
const totalAmountEl = document.getElementById('total-amount');
const filterCategory = document.getElementById('filter-category');

let allExpenses = [];

async function loadExpenses() {
  const res = await fetch('/api/expenses');
  allExpenses = await res.json();
  renderExpenses();
}

function renderExpenses() {
  const selectedCategory = filterCategory.value;
  const visibleExpenses = selectedCategory === 'All'
    ? allExpenses
    : allExpenses.filter((item) => item.category === selectedCategory);

  expenseList.innerHTML = '';
  let total = 0;

  visibleExpenses.forEach((item) => {
    total += item.amount;

    const li = document.createElement('li');
    li.className = 'expense-item';

    const leftDiv = document.createElement('div');
    const titleSpan = document.createElement('strong');
    titleSpan.textContent = item.title; // textContent prevents XSS

    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = item.category;

    leftDiv.append(titleSpan, badge);

    const rightDiv = document.createElement('div');
    rightDiv.className = 'item-actions';

    const amountSpan = document.createElement('span');
    amountSpan.textContent = `$${item.amount.toFixed(2)}`;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteExpense(item.id));

    rightDiv.append(amountSpan, deleteBtn);
    li.append(leftDiv, rightDiv);
    expenseList.appendChild(li);
  });

  totalAmountEl.textContent = `$${total.toFixed(2)}`;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  errorMsg.textContent = '';

  const payload = {
    title: titleInput.value,
    amount: parseFloat(amountInput.value),
    category: categoryInput.value
  };

  const res = await fetch('/api/expenses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const data = await res.json();
    errorMsg.textContent = data.error || 'Failed to add expense.';
    return;
  }

  titleInput.value = '';
  amountInput.value = '';
  await loadExpenses();
});

async function deleteExpense(id) {
  await fetch(`/api/expenses/${id}`, { method: 'DELETE' });
  await loadExpenses();
}

filterCategory.addEventListener('change', renderExpenses);

loadExpenses();