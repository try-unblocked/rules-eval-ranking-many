import React, { useState, useEffect } from 'react';

// Violates: No functional component with hooks properly (uses useEffect for data fetching)
// Violates: Inline styles (forbidden)
// Violates: Missing key props in list rendering
// Violates: No ARIA labels on interactive elements
// Violates: No useCallback/useMemo for props passed to children

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Violation: Using useEffect for data fetching instead of a data fetching library
  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
    fetch(`/api/users/${id}`, { method: 'DELETE' });
    setUsers(users.filter(u => u.id !== id));
  };

  if (loading) return <div style={{ color: 'gray', fontSize: '14px' }}>Loading...</div>;

  return (
    // Violation: Inline styles everywhere
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', margin: '10px' }}>
      <h2 style={{ color: '#333', marginBottom: '16px' }}>Users</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {/* Violation: Missing key prop in .map() */}
        {users.map((user) => (
          <li style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>
            <span style={{ fontWeight: 'bold' }}>{user.name}</span>
            <span style={{ color: '#666', marginLeft: '8px' }}>{user.email}</span>
            {/* Violation: No aria-label on button */}
            {/* Violation: handleDelete not wrapped in useCallback */}
            <button
              style={{ marginLeft: '16px', color: 'red', border: 'none', cursor: 'pointer' }}
              onClick={() => handleDelete(user.id)}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
