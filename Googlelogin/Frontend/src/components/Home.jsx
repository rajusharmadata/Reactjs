import React, { useState, useEffect } from 'react';
import GoogleLogin from './GoogleLogin';

function Home() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user-info');
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
      } catch (error) {
        console.error('❌ Error parsing stored user data:', error);
        localStorage.removeItem('user-info');
      }
    }
    setLoading(false);
  }, []);

  if (loading) {
    return <h1>Data is Loading...</h1>;
  }

  return (
    <div>
      <h1>This is Home page</h1>

      {user ? (
        <div>
          <h2>👤 Username: {user.name}</h2>
          <h2>📧 Email: {user.email}</h2>
          <img
            src={user.image}
            alt="User profile"
            width={100}
            style={{ borderRadius: '50%', marginTop: '10px' }}
          />
        </div>
      ) : (
        <GoogleLogin />
      )}
    </div>
  );
}

export default Home;
