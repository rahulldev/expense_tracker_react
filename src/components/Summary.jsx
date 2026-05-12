import Filter from "./Filter";

export default function Summary({ total, filter, setFilter }) {
  return (
    <div className="summary">
      <div className="total">Total: ${total}</div>

      <Filter filter={filter} setFilter={setFilter} />
    </div>
  );
}
