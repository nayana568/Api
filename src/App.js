import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UserTable from './UserTable';
import CreateUserForm from './CreateUserForm';
import './Index.css';


const API_URL = 'https://jsonplaceholder.typicode.com/users';

function App() {
  const [users, setUsers] = useState([]);
  const [editingUserId, setEditingUserId] = useState(null);

  useEffect(() => {
    axios.get(API_URL)
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, []);

  const addUser = (newUser) => {
    axios.post(API_URL, newUser)
      .then((res) => setUsers([...users, res.data]))
      .catch((err) => console.error(err));
  };

  const deleteUser = (id) => {
    axios.delete(`${API_URL}/${id}`)
      .then(() => setUsers(users.filter((user) => user.id !== id)))
      .catch((err) => console.error(err));
  };

  const startEdit = (id) => {
    setEditingUserId(id);
  };

  const saveEdit = (id, updatedUser) => {
    axios.put(`${API_URL}/${id}`, updatedUser)
      .then(() => {
        setUsers(users.map((user) => (user.id === id ? updatedUser : user)));
        setEditingUserId(null);
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="container">
      <h2>User List CRUD App</h2>
      <CreateUserForm onAddUser={addUser} />
      <UserTable
        users={users}
        onDelete={deleteUser}
        onEdit={startEdit}
        onSaveEdit={saveEdit}
        editingUserId={editingUserId}
      />
    </div>
  );
}

export default App;