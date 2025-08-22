import React, { useState } from 'react';

function UserTable({ users, onDelete, onEdit, onSaveEdit, editingUserId }) {
  const [editForm, setEditForm] = useState({});

  const handleChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleSave = (id) => {
    onSaveEdit(id, { ...editForm, id });
    setEditForm({});
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th><th>Email</th><th>Phone</th><th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            {editingUserId === user.id ? (
              <>
                <td><input name="name" defaultValue={user.name} onChange={handleChange} /></td>
                <td><input name="email" defaultValue={user.email} onChange={handleChange} /></td>
                <td><input name="phone" defaultValue={user.phone} onChange={handleChange} /></td>
                <td>
                  <button className="btn save" onClick={() => handleSave(user.id)}>Save</button>
                </td>
              </>
            ) : (
              <>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>
                  <button className="btn view">View</button>
                  <button className="btn edit" onClick={() => onEdit(user.id)}>Edit</button>
                  <button className="btn delete" onClick={() => onDelete(user.id)}>Delete</button>
                </td>
              </>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserTable;