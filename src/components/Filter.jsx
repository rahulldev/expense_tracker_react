export default function Filter({ filter, setFilter }) {
  return (
    <div className="filter-box">
      <label>Filter by Category:</label>

      <select
        className="select"
        value={filter}
        onChange={(e) => {
          setFilter(e.target.value);
        }}
      >
        <option>All</option>
        <option>Food</option>
        <option>Transport</option>
        <option>Shopping</option>
        <option>Bills</option>
      </select>
    </div>
  );
}
