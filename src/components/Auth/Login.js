
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Auth.css';
import Header from '../Header';
import SpecializationSelector from './SpecializationSelector';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [specialization, setSpecialization] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const loginRole = (params.get('role') || 'patient').toLowerCase(); // ✅ Normalize role casing

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Email and password are required.");
      return;
    }

    if (loginRole === "doctor" && !specialization) {
      alert("Please select a specialization.");
      return;
    }

    try {
      const response = await fetch('http://localhost:5205/api/Logins/authenticate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          specialization: loginRole === "doctor" ? specialization : null,
          role: loginRole
        })
      });

      if (response.ok) {
        const user = await response.json();

        if (user.role !== loginRole) {
          alert(`Role mismatch. You are registered as a ${user.role}.`);
          return;
        }

        localStorage.setItem('authToken', user.token);
        localStorage.setItem('currentUser', JSON.stringify(user));

        alert(`Welcome back, ${user.name}!`);
        if (loginRole === 'doctor') {
          navigate('/doctor-dashboard');
        } else {
          navigate('/specializations');
        }
      } else {
        const error = await response.text();
        alert(`Login failed: ${error}`);
      }
    } catch (err) {
      alert('Login failed. Please try again later.');
      console.error(err);
    }
  };

  return (
    <div className="auth-container">
      <Header />
      <h2>Login to HealthConnect</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {loginRole === 'doctor' && (
          <SpecializationSelector
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
          />
        )}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account?{' '}
        <span className="auth-link" onClick={() => navigate(`/register?role=${loginRole}`)}>
          Register here
        </span>
      </p>
    </div>
  );
};

export default Login;
