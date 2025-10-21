import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  
  useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from?.pathname || '/products';
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    
    setTimeout(() => {
      if (!username || !password) {
        setError('Username dan password harus diisi, bro');
        setIsLoading(false);
        return;
      }
      
      const success = login(username, password);
      if (success) {
        const from = location.state?.from?.pathname || '/products';
        navigate(from, { replace: true });
      } else {
        setError('Login gagal, coba lagi');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>Gen Z</h1>
          <p>Lanjutkan belanja dengan akun kamu</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username"
              disabled={isLoading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              disabled={isLoading}
            />
          </div>
          
          <button 
            type="submit" 
            className={`btn ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="btn-spinner"></span>
            ) : 'Masuk'}
          </button>
        </form>
        
        <div className="login-footer">
          <p>Belum punya akun? <a href="#">Daftar sekarang</a></p>
          <p className="login-note">
            Ini cuma simulasi login, bro. Isi aja username dan password apa saja untuk lanjut.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;