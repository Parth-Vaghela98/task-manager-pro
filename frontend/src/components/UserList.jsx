import { useEffect, useState } from 'react';
import { fetchUsers, deleteUser } from '../services/api';

function UserList() {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const res = await fetchUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <ul>
      {users.map(user => (
        <li key={user._id}>
          {user.name} ({user.email})
          <button onClick={() => {
            deleteUser(user._id);
            loadUsers();
          }}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default UserList;
