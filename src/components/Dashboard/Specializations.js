
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Specializations.css';
import Header from '../Header';

function Specializations() {
  const navigate = useNavigate();
  const [specializations, setSpecializations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    // Redirect doctors away from this page
    if (currentUser?.role === 'doctor') {
      alert('Doctors do not have access to Specializations.');
      navigate('/doctor-dashboard');
      return;
    }

    // Fetch specializations if not a doctor
    fetch('http://localhost:5128/api/Specializations')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch specializations');
        }
        return response.json();
      })
      .then((data) => {
        setSpecializations(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching data:', err);
        setError('Unable to load specializations');
        setLoading(false);
      });
  }, [navigate]);

  const handleSpecializationClick = (specName) => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
      alert('Please login to continue.');
      navigate('/login-selection');
    } else {
      navigate(`/doctors/${specName.toLowerCase()}`);
    }
  };

  return (
    <div className="specializations-container">
      <Header />
      <h1>Select Specialization</h1>

      {loading && <p>Loading specializations...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div className="specialization-grid">
        {specializations.map((spec) => (
          <div
            key={spec.id}
            className="specialization-card"
            onClick={() => handleSpecializationClick(spec.name)}
            style={{ cursor: 'pointer' }}
          >
            <img src={spec.imageUrl} alt={spec.name} className="specialization-image" />
            <h3>{spec.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Specializations;
