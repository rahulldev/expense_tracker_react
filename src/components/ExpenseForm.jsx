import Button from "./Button";

export default function ExpenseForm({
  expenseName,
  setExpenseName,
  amount,
  setAmount,
  category,
  setCategory,
  date,
  setDate,
  expenses,
  setExpenses,
}) {
  return (
    <div className="form-grid">
      <input
        className="input"
        type="text"
        placeholder="Expense Name"
        value={expenseName}
        onChange={(e) => {
          setExpenseName(e.target.value);
        }}
      />

      <input
        className="input"
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />

      <select
        className="select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Select Category</option>
        <option>Food</option>
        <option>Transport</option>
        <option>Shopping</option>
        <option>Bills</option>
      </select>

      <input
        className="input"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <Button
        text="Add Expense"
        className="btn-green"
        onclick={() => {
          const newObj = {
            id: expenses.length + 1,
            name: expenseName,
            amount,
            category,
            date,
          };

          setExpenses((prev) => [...prev, newObj]);
        }}
      />
    </div>
  );
}
