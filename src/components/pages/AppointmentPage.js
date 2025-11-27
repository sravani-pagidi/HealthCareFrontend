import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import TimePicker from "react-time-picker";
import "react-time-picker/dist/TimePicker.css";
import "./AppointmentPage.css";
import Header from "../Header";

const Appointment = () => {
  const { doctorId, mode } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [doctor, setDoctor] = useState(location.state?.doctor || null);
  const rescheduleInfo = JSON.parse(localStorage.getItem("rescheduleInfo"));
  const isReschedule = !!rescheduleInfo;

  useEffect(() => {
    const fetchDoctor = async () => {
      if (!doctor && doctorId) {
        try {
          const response = await fetch(`http://localhost:5205/api/Register/${doctorId}`);
          if (!response.ok) throw new Error("Doctor not found");
          const data = await response.json();
          setDoctor(data);
        } catch (error) {
          console.error("Failed to fetch doctor:", error);
        }
      }
    };

    fetchDoctor();
  }, [doctorId, doctor]);

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const isPastDate = (selectedDate) => {
    const today = new Date();
    const chosen = new Date(selectedDate);
    return chosen < today.setHours(0, 0, 0, 0);
  };

  const handleConfirm = async () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const token = localStorage.getItem("authToken");

    if (!date || !time) {
      alert("Please select both date and time.");
      return;
    }

    if (isPastDate(date)) {
      alert("Please select a future date.");
      return;
    }

    if (!doctor || !doctor.id) {
      alert("Doctor information is missing.");
      return;
    }

    if (!token || !currentUser) {
      alert("You must be logged in to confirm appointments.");
      navigate("/login");
      return;
    }

    try {
      if (isReschedule) {
        const response = await fetch(
  `http://localhost:5151/api/PatientDashboard/reschedule/${rescheduleInfo.id}`,
  {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ date, time }) // ✅ match backend DTO
  }
);


        if (!response.ok) throw new Error("Reschedule failed");

        localStorage.removeItem("rescheduleInfo");
        setConfirmed(true);
        setTimeout(() => navigate("/"), 2000);
        return;
      }

      const appointmentPayload = {
        doctorId: String(doctor.id),
        doctorName: doctor.name,
        specialization: doctor.specialization,
        patientName: currentUser.name || "Unknown Patient",
        patientEmail: currentUser.email || "unknown@example.com",
        date,
        time,
        mode: mode || "Offline",
        symptoms,
        status: "Pending"
      };

      const response = await fetch("http://localhost:5258/api/appointment/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(appointmentPayload)
      });

      const responseText = await response.text();
      if (!response.ok) throw new Error(`Appointment creation failed: ${responseText}`);

      setConfirmed(true);
      setTimeout(() => navigate("/"), 2000);
    } catch (error) {
      console.error("Error creating appointment:", error);
      alert(`Failed to create appointment: ${error.message}`);
    }
  };

  if (!doctor) {
    return (
      <div className="appointment-wrapper">
        <Header />
        <p style={{ padding: "100px", textAlign: "center" }}>
          ❌ Doctor not found. Please go back and select a doctor again.
        </p>
      </div>
    );
  }

  return (
    <div className="appointment-wrapper">
      <Header />
      <div className="appointment-card">
        <div className="doctor-profile">
          <img
            src={`http://localhost:5205${doctor.profileImageUrl}`}
            alt={doctor.name || "Doctor Avatar"}
            className="doctor-avatar"
          />
          <div className="doctor-meta">
            <h2>🩺 {isReschedule ? "Reschedule Appointment" : "Book an Appointment"}</h2>
            <p>Doctor ID: <strong>{doctorId}</strong></p>
            <p><strong>{doctor.name}</strong></p>
            <p>{doctor.specialization} — {doctor.location}</p>
          </div>
        </div>

        {!confirmed ? (
          <div className="form-section">
            <div className="input-group">
              <label htmlFor="date">📅 Select Date</label>
              <input
                type="date"
                id="date"
                value={date}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>⏰ Select Time</label>
              <TimePicker
                onChange={setTime}
                value={time}
                format="hh:mm a"
                disableClock={false}
                clearIcon={null}
              />
            </div>

            <div className="input-group">
              <label>📝 Symptoms</label>
              <textarea
                rows="3"
                placeholder="Describe your symptoms"
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
              />
            </div>

            <button className="confirm-btn" onClick={handleConfirm}>
              {isReschedule ? "Confirm Reschedule" : "Confirm Appointment"}
            </button>
          </div>
        ) : (
          <div className="confirmation-section">
            <div className="success-icon">🎉</div>
            <p className="confirmation-text">
              {isReschedule ? "Reschedule confirmed" : "Appointment confirmed"} for <strong>{date}</strong> at <strong>{time}</strong>
            </p>
            <p>Redirecting to your dashboard...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Appointment;
