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
