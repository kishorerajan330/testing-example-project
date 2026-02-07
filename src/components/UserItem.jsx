export default function UserItem({ user, onDelete }) {
  return (
    <li>
      {user.name}
      <button onClick={() => onDelete(user.id)}>Delete</button>
    </li>
  );
}
