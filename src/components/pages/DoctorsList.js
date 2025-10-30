
// import React from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import doctors from '../data/DoctorData';
// import './DoctorList.css';
// import Header from '../Header';
// import About from '../About';
// import ContactUs from '../ContactUs';
// import Footer from '../Footer';

// const DoctorList = () => {
//   const { specialization } = useParams();
//   const navigate = useNavigate();

//   const getMatchingSpecialty = (specialization) => {
//     const map = {
//       cardiology: 'Cardiologist',
//       dermatology: 'Dermatologist',
//       orthopedics: 'Orthopedic Surgeon',
//       pediatrics: 'Pediatrician',
//       neurology: 'Neurologist',
//       dentist: 'Dentist'
//     };
//     return map[specialization.toLowerCase()] || specialization;
//   };

//   const handleBooking = (doctor, mode) => {
//     navigate(`/book/${doctor.id}/${mode.toLowerCase()}`);
//   };

//   const specialty = getMatchingSpecialty(specialization);

//   const filteredDoctors = doctors.filter(
//     (doc) => doc.specialty.toLowerCase() === specialty.toLowerCase()
//   );

//   return (
//     <div className="doctor-list-container">
//       <Header />
//       <h1 className="page-title">
//         Doctors in {specialization.charAt(0).toUpperCase() + specialization.slice(1)}
//       </h1>
//       {filteredDoctors.length > 0 ? (
//         <ul className="doctor-list">
//           {filteredDoctors.map((doc) => (
//             <li key={doc.id} className="doctor-card">
//               <img src={doc.picture} alt={doc.name} className="doctor-image" />
//               <div className="doctor-details">
//                 <h3>{doc.name}</h3>
//                 <p><strong>Specialty:</strong> {doc.specialty}</p>
//                 <p><strong>Experience:</strong> {doc.experience} years</p>
//                 <p><strong>Rating:</strong> ⭐ {doc.rating}</p>
//                 <p><strong>Location:</strong> {doc.location}</p>
//                 <div className="mode-buttons">
//                   <button
//                     onClick={() => handleBooking(doc, 'Offline')}
//                     className="offline-btn"
//                   >
//                     Book Appointment
//                   </button>
//                 </div>
//               </div>
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p className="no-results">No doctors found for this specialization.</p>
//       )}
//       <About />
//       <ContactUs />
//       <Footer />
//     </div>
//   );
// };

// export default DoctorList;



// import React, { useEffect, useState } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import './DoctorList.css';
// import Header from '../Header';
// import About from '../About';
// import ContactUs from '../ContactUs';
// import Footer from '../Footer';

// const DoctorList = () => {
//   const { specialization } = useParams();
//   const navigate = useNavigate();
//   const [doctors, setDoctors] = useState([]);

//   const getMatchingSpecialty = (specialization) => {
//     const map = {
//       cardiology: 'Cardiologist',
//       dermatology: 'Dermatologist',
//       orthopedics: 'Orthopedic Surgeon',
//       pediatrics: 'Pediatrician',
//       neurology: 'Neurologist',
//       dentist: 'Dentist'
//     };
//     return map[specialization.toLowerCase()] || specialization;
//   };

//   const specialty = getMatchingSpecialty(specialization);

//   useEffect(() => {
//     const fetchDoctors = async () => {
//       try {
//         console.log("Requested specialization:", specialization);
//         console.log("Mapped specialty:", specialty);

//         const response = await fetch(`http://localhost:5205/api/Register/specialization/${specialty}`);
//         console.log("Response status:", response.status);

//         const contentType = response.headers.get("content-type");
//         console.log("Content-Type:", contentType);

//         if (!response.ok) {
//           const errorText = await response.text();
//           console.error("Fetch failed:", errorText);
//           return;
//         }

//         if (contentType && contentType.includes("application/json")) {
//           const data = await response.json();
//           console.log("Fetched doctors:", data);
//           setDoctors(data);
//         } else {
//           console.error("Unexpected response format");
//         }
//       } catch (error) {
//         console.error("Error fetching doctors:", error);
//       }
//     };

//     fetchDoctors();
//   }, [specialty]);

//   const handleBooking = (doctor, mode) => {
//     navigate(`/book/${doctor.id}/${mode.toLowerCase()}`);
//   };

//   return (
//     <div className="doctor-list-container">
//       <Header />
//       <h1 className="page-title">
//         Doctors in {specialty}
//       </h1>
//       {doctors.length > 0 ? (
//         <ul className="doctor-list">
//           {doctors.map((doc) => (
//             <li key={doc.id} className="doctor-card">
//               <img
//                 src={`http://localhost:5205${doc.profileImageUrl}`}
//                 alt={doc.name}
//                 className="doctor-image"
//               />
//               <div className="doctor-details">
//                 <h3>{doc.name}</h3>
//                 <p><strong>Specialty:</strong> {doc.specialization}</p>
//                 <p><strong>Experience:</strong> {doc.experience} years</p>
//                 <div className="mode-buttons">
//                   <button
//                     onClick={() => handleBooking(doc, 'Offline')}
//                     className="offline-btn"
//                   >
//                     Book Appointment
//                   </button>
//                 </div>
//               </div>
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p className="no-results">No doctors found for this specialization.</p>
//       )}
//       <About />
//       <ContactUs />
//       <Footer />
//     </div>
//   );
// };

// export default DoctorList;


import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './DoctorList.css';
import Header from '../Header';
import About from '../About';
import ContactUs from '../ContactUs';
import Footer from '../Footer';

const DoctorList = () => {
  const { specialization } = useParams();
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);

  const getMatchingSpecialty = (specialization) => {
    const map = {
      cardiology: 'Cardiologist',
      dermatology: 'Dermatologist',
      orthopedics: 'Orthopedic Surgeon',
      pediatrics: 'Pediatrician',
      neurology: 'Neurologist',
      dentist: 'Dentist'
    };
    return map[specialization.toLowerCase()] || specialization;
  };

  const specialty = getMatchingSpecialty(specialization);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch(`http://localhost:5205/api/Register/specialization/${specialty}`);
        if (!response.ok) throw new Error("Failed to fetch doctors");

        const data = await response.json();
        setDoctors(data);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      }
    };

    fetchDoctors();
  }, [specialty]);

  const handleBooking = (doctor, mode) => {
    navigate(`/book/${doctor.id}/${mode.toLowerCase()}`, { state: { doctor } });
  };

  return (
    <div className="doctor-list-container">
      <Header />
      <h1 className="page-title">Doctors in {specialty}</h1>
      {doctors.length > 0 ? (
        <ul className="doctor-list">
          {doctors.map((doc) => (
            <li key={doc.id} className="doctor-card">
              <img
                src={`http://localhost:5205${doc.profileImageUrl}`}
                alt={doc.name}
                className="doctor-image"
              />
              <div className="doctor-details">
                <h3>{doc.name}</h3>
                <p><strong>Specialty:</strong> {doc.specialization}</p>
                <p><strong>Experience:</strong> {doc.experience} years</p>
                <div className="mode-buttons">
                  <button
                    onClick={() => handleBooking(doc, 'Offline')}
                    className="offline-btn"
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="no-results">No doctors found for this specialization.</p>
      )}
      <About />
      <ContactUs />
      <Footer />
    </div>
  );
};

export default DoctorList;
