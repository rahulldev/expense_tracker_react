// App.jsx
import { useState } from "react";
import ExpenseTracker from "./components/ExpenseTracker";

export default function App() {
  const [expenseName, setExpenseName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date());
  const [filter, setFilter] = useState("All");
  return (
    <div>
      <ExpenseTracker
        expenseName={expenseName}
        setExpenseName={setExpenseName}
        amount={amount}
        setAmount={setAmount}
        category={category}
        setCategory={setCategory}
        date={date}
        setDate={setDate}
        filter={filter}
        setFilter={setFilter}
      />
    </div>
  );
}
