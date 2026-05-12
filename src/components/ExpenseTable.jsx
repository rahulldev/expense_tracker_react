// import { useState } from "react";
import ExpenseRow from "./ExpenseRow";

export default function ExpenseTable({ expenses, setExpenses }) {
  //   const [currid, setcurrid] = useState(null);

  return (
    <table>
      <thead>
        <tr>
          <th>Expense Name</th>
          <th>Amount</th>
          <th>Category</th>
          <th>Date</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {expenses.map((expense) => (
          <ExpenseRow
            key={expense.id}
            name={expense.name}
            amount={expense.amount}
            category={expense.category}
            date={expense.date}
            // onEdit={() => setcurrid(expense.id)}
            onDelete={() =>
              setExpenses((prev) => prev.filter((res) => res.id !== expense.id))
            }
          />
        ))}
      </tbody>
    </table>
  );
}
