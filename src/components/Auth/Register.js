
// import { useState } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import './Auth.css';
// import Header from '../Header';
// import SpecializationSelector from './SpecializationSelector';

// const Register = () => {
//   const location = useLocation();
//   const params = new URLSearchParams(location.search);
//   const initialRole = params.get('role') || 'patient';

//   const [name, setName] = useState('');
//   const [role] = useState(initialRole);
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [specialization, setSpecialization] = useState('');
//   const navigate = useNavigate();

//   const handleRegister = async (e) => {
//     e.preventDefault();

//     const nameRegex = /^[A-Za-z\s]+$/;
//     if (!nameRegex.test(name)) {
//       alert('Name must contain only letters and spaces.');
//       return;
//     }

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       alert('Please enter a valid email address.');
//       return;
//     }

//     const passwordRegex = /^(?!^\d+$)(?=.*[A-Za-z])(?=.*[!@#$%^&*])(?=.*\d)[A-Za-z\d!@#$%^&*]{8,}$/;
//     if (!passwordRegex.test(password)) {
//       alert('Password must be at least 8 characters long and include letters, numbers, and special characters.');
//       return;
//     }

//     const newUser = {
//       name,
//       email,
//       password,
//       specialization: role === 'doctor' ? specialization : null,
//       role
//     };

//     try {
//       const response = await fetch('http://localhost:5205/api/Register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(newUser)
//       });

//       if (response.ok) {
//         alert('Registration successful!');
//         navigate(`/login?role=${role}`);
//       } else if (response.status === 409) {
//         alert('Email already registered. Please login or use a different email.');
//       } else {
//         const error = await response.text();
//         alert(`Registration failed: ${error}`);
//       }
//     } catch (err) {
//       alert('Error connecting to server. Please try again later.');
//       console.error(err);
//     }
//   };

//   return (
//     <div className="auth-container">
//       <Header />
//       <h2>Create Your HealthConnect Account</h2>
//       <form onSubmit={handleRegister}>
//         <input
//           type="text"
//           placeholder="Full Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//         />

//         {role === 'doctor' && (
//           <SpecializationSelector
//             value={specialization}
//             onChange={(e) => setSpecialization(e.target.value)}
//           />
//         )}

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Create Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit">Register</button>
//       </form>

//       <p>
//         Already have an account?{' '}
//         <span className="auth-link" onClick={() => navigate(`/login?role=${role}`)}>
//           Login here
//         </span>
//       </p>
//     </div>
//   );
// };

// export default Register;

// import { useState } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import './Auth.css';
// import Header from '../Header';
// import SpecializationSelector from './SpecializationSelector';

// const Register = () => {
//   const location = useLocation();
//   const params = new URLSearchParams(location.search);
//   const initialRole = (params.get('role') || 'patient').toLowerCase(); // ✅ Normalize role casing

//   const [name, setName] = useState('');
//   const [role] = useState(initialRole);
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [specialization, setSpecialization] = useState('');
  

//   const navigate = useNavigate();

//   const handleRegister = async (e) => {
//     e.preventDefault();

//     const nameRegex = /^[A-Za-z\s]+$/;
//     if (!nameRegex.test(name)) {
//       alert('Name must contain only letters and spaces.');
//       return;
//     }

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       alert('Please enter a valid email address.');
//       return;
//     }

//     const passwordRegex = /^(?!^\d+$)(?=.*[A-Za-z])(?=.*[!@#$%^&*])(?=.*\d)[A-Za-z\d!@#$%^&*]{8,}$/;
//     if (!passwordRegex.test(password)) {
//       alert('Password must be at least 8 characters long and include letters, numbers, and special characters.');
//       return;
//     }

//     const newUser = {
//       name,
//       email,
//       password,
//       specialization: role === 'doctor' ? specialization : null,
//       role
//     };

//     console.log("Submitting user:", newUser);
//     try {
//       const response = await fetch('http://localhost:5205/api/Register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(newUser)
//       });

//       if (response.ok) {
//         alert('Registration successful! Please log in to continue.');
//         navigate(`/login?role=${role}`);
//       } else if (response.status === 409) {
//         alert('Email already registered. Please login or use a different email.');
//       } else {
//         const error = await response.text();
//         alert(`Registration failed: ${error}`);
//       }
//     } catch (err) {
//       alert('Error connecting to server. Please try again later.');
//       console.error(err);
//     }
//   };

//   return (
//     <div className="auth-container">
//       <Header />
//       <h2>Create Your HealthConnect Account</h2>
//       <form onSubmit={handleRegister}>
//         <input
//           type="text"
//           placeholder="Full Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//         />

//         {role === 'doctor' && (
//           <SpecializationSelector
//             value={specialization}
//             onChange={(e) => setSpecialization(e.target.value)}
//           />
//         )}

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Create Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit">Register</button>
//       </form>

//       <p>
//         Already have an account?{' '}
//         <span className="auth-link" onClick={() => navigate(`/login?role=${role}`)}>
//           Login here
//         </span>
//       </p>
//     </div>
//   );
// };

// export default Register;

import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Auth.css';
import Header from '../Header';
import SpecializationSelector from './SpecializationSelector';

const Register = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initialRole = (params.get('role') || 'patient').toLowerCase();

  const [name, setName] = useState('');
  const [role] = useState(initialRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [experience, setExperience] = useState('');
  const [profileImage, setProfileImage] = useState(null);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
      alert('Name must contain only letters and spaces.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    const passwordRegex = /^(?!^\d+$)(?=.*[A-Za-z])(?=.*[!@#$%^&*])(?=.*\d)[A-Za-z\d!@#$%^&*]{8,}$/;
    if (!passwordRegex.test(password)) {
      alert('Password must be at least 8 characters long and include letters, numbers, and special characters.');
      return;
    }

    if (role === 'doctor') {
      if (!specialization) {
        alert('Please select a specialization.');
        return;
      }
      if (!experience || isNaN(experience) || experience < 0) {
        alert('Please enter a valid experience in years.');
        return;
      }
      if (!profileImage) {
        alert('Please upload a profile image.');
        return;
      }
    }

    const formData = new FormData();
    formData.append('Name', name);
    formData.append('Email', email);
    formData.append('Password', password);
    formData.append('Role', role);
    formData.append('Specialization', role === 'doctor' ? specialization : '');
    formData.append('Experience', role === 'doctor' ? experience : '');
    if (role === 'doctor' && profileImage) {
      formData.append('ProfileImage', profileImage);
    }

    try {
      const response = await fetch('http://localhost:5205/api/Register', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        alert('Registration successful! Please log in to continue.');
        navigate(`/login?role=${role}`);
      } else if (response.status === 409) {
        alert('Email already registered. Please login or use a different email.');
      } else {
        const error = await response.text();
        alert(`Registration failed: ${error}`);
      }
    } catch (err) {
      alert('Error connecting to server. Please try again later.');
      console.error(err);
    }
  };

  return (
    <div className="auth-container">
      <Header />
      <h2>Create Your HealthConnect Account</h2>
      <form onSubmit={handleRegister} encType="multipart/form-data">
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        {role === 'doctor' && (
          <>
            <SpecializationSelector
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
            />

            <input
              type="number"
              placeholder="Years of Experience"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              min="0"
              required
            />

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setProfileImage(e.target.files[0])}
              required
            />

            {/* {profileImage && (
              <img
                src={URL.createObjectURL(profileImage)}
                alt="Preview"
                style={{ width: '150px', marginTop: '10px', borderRadius: '8px' }}
              />
            )} */}
              {profileImage && (
                    <p style={{ marginTop: '5px', fontStyle: 'italic', color: '#555' }}>
                      {/* Selected file: {profileImage.name} */}
                    </p>
                  )}

          </>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Create Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Register</button>
      </form>

      <p>
        Already have an account?{' '}
        <span className="auth-link" onClick={() => navigate(`/login?role=${role}`)}>
          Login here
        </span>
      </p>
    </div>
  );
};

export default Register;
