import Button from "./Button";

export default function ExpenseRow({
  name,
  amount,
  category,
  date,

  onEdit,
  onDelete,
}) {
  return (
    <tr>
      <td>{name}</td>
      <td>${amount}</td>
      <td>{category}</td>
      <td>{date}</td>

      <td>
        <Button text="Edit" className="btn-small" onclick={onEdit} />

        <Button text="Delete" className="btn-small" onclick={onDelete} />
      </td>
    </tr>
  );
}
