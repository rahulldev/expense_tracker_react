import { useState } from "react";
import ExpenseForm from "./ExpenseForm";
import ExpenseTable from "./ExpenseTable";
import Summary from "./Summary";

export default function ExpenseTracker({
  expenseName,
  setExpenseName,
  amount,
  setAmount,
  category,
  setCategory,
  date,
  setDate,
  filter,
  setFilter,
}) {
  const expense = [
    {
      id: 1,
      name: "travel",
      amount: 50,
      category: "Transport",
      date: "2024-07-21",
    },
    {
      id: 2,
      name: "maggi",
      amount: 20,
      category: "Food",
      date: "2024-07-15",
    },
  ];

  const [expenses, setExpenses] = useState(expense);
  const total = expenses.reduce((acc, item) => acc + item.amount, 0);

  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((exp) => exp.category === filter);
  return (
    <div className="container">
      <h1 className="title">Expense Tracker</h1>

      <ExpenseForm
        expenseName={expenseName}
        setExpenseName={setExpenseName}
        amount={amount}
        setAmount={setAmount}
        category={category}
        setCategory={setCategory}
        date={date}
        setDate={setDate}
        expenses={expenses}
        setExpenses={setExpenses}
      />

      <ExpenseTable expenses={filteredExpenses} setExpenses={setExpenses} />

      <Summary total={total} filter={filter} setFilter={setFilter} />
    </div>
  );
}
