import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../Header";
import "./PatientDashboard.css";
import About from "../About";
import ContactUs from "../ContactUs";
import Footer from "../Footer";

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const token = localStorage.getItem("authToken");

  const fetchAppointments = async () => {
    try {
      const response = await fetch(
        `http://localhost:5151/api/PatientDashboard/appointments?patientEmail=${currentUser.email}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const text = await response.text();
      if (!text) {
        setAppointments([]);
        return;
      }

      const data = JSON.parse(text);
      setAppointments(data);
    } catch (error) {
      console.error("Failed to fetch appointments:", error);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [currentUser.email, token]);

  const handleAccept = async (appt) => {
    try {
      const response = await fetch(
        `http://localhost:5151/api/PatientDashboard/accept/${appt.id}`, // ✅ Correct endpoint
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!response.ok) throw new Error("Failed to accept appointment");

      await fetchAppointments(); // ✅ Refresh from backend
      localStorage.removeItem("rescheduleInfo"); // ✅ Optional cleanup
    } catch (error) {
      console.error("Error accepting appointment:", error);
      alert("Failed to accept appointment.");
    }
  };

const handleReschedule = async (appt) => {
  try {
    const response = await fetch(`http://localhost:5205/api/Register/${appt.doctorId}`);
    if (!response.ok) throw new Error("Doctor not found");

    const doctorProfile = await response.json();

    // Merge appointment info into doctor object if needed
    const doctorWithAppointment = {
      ...doctorProfile,
      date: appt.date,
      time: appt.time,
      symptoms: appt.symptoms,
      status: appt.status,
      consultation: appt.consultation,
      appointmentId: appt.id
    };

    localStorage.setItem("rescheduleInfo", JSON.stringify(appt));
    navigate(`/book/${appt.doctorId}/offline`, { state: { doctor: doctorWithAppointment } });
  } catch (error) {
    console.error("Failed to fetch doctor profile:", error);
    alert("Unable to load doctor details for rescheduling.");
  }
  

};

  return (
    <>
      <Header />
      <div className="dashboard-container">
        <h2>Welcome {currentUser.name}</h2>
        <p><strong>Role:</strong> Patient</p>

        <div className="appointments-list">
          <h3>Your Appointments</h3>
          {appointments.length === 0 ? (
            <p>No appointments scheduled.</p>
          ) : (
            <ul>
              {appointments.map((appt) => (
                <li key={appt.id} className={`appointment-card ${appt.status.toLowerCase()}`}>
                  <p><strong>Doctor:</strong> {appt.doctorName}</p>
                  <p><strong>Specialization:</strong> {appt.specialization}</p>
                  <p><strong>Date:</strong> {appt.date}</p>
                  <p><strong>Time:</strong> {appt.time}</p>
                  <p><strong>Status:</strong> {appt.status}</p>
                  <p><strong>Consultation:</strong> {appt.consultation || "Not yet provided"}</p>

                  {appt.status === "Rescheduled" && (
                    <>
                      <p className="reschedule-note">📅 This appointment has been rescheduled by the doctor.</p>
                      {!["Accepted", "Completed", "Cancelled"].includes(appt.status) && (
                        <div className="reschedule-actions">
                          <button onClick={() => handleAccept(appt)}>Accept New Time</button>
                          <button onClick={() => handleReschedule(appt)}>Reschedule Again</button>
                        </div>
                      )}
                    </>
                  )}

                  {appt.status === "Cancelled" && (
                    <button className="reschedule-button" onClick={() => handleReschedule(appt)}>
                      Reschedule
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="info-column">
        <About />
        <ContactUs />
        <Footer />
      </div>
    </>
  );
};

export default PatientDashboard;
