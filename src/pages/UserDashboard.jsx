import { useState } from "react";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";

export default function UserDashboard() {
  const [users, setUsers] = useState([]);

  const addUser = (name) => {
    setUsers([...users, { id: Date.now(), name }]);
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div>
      <h1>User Dashboard</h1>
      <UserForm onAdd={addUser} />
      <UserList users={users} onDelete={deleteUser} />
    </div>
  );
}
