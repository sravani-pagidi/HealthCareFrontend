import { useEffect, useState } from "react";
import "./DoctorDashboard.css";
import Header from "../Header";
import About from "../About";
import ContactUs from "../ContactUs";
import Footer from "../Footer";
import TimePicker from "react-time-picker";

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [filteredDate, setFilteredDate] = useState("");
  const [rescheduleId, setRescheduleId] = useState(null);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  const [consultationNotes, setConsultationNotes] = useState({});
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const token = localStorage.getItem("authToken");
  


  const fetchAppointments = async () => {
    try {
      const response = await fetch(
        `http://localhost:5127/api/DoctorDashboard/appointments?doctorId=${currentUser.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      const data = await response.json();
      setAppointments(data);
    } catch (error) {
      console.error("Failed to fetch doctor appointments:", error);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [currentUser.id, token]);

  // ✅ Auto-refresh every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchAppointments();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleComplete = async (id) => {
    const notes = consultationNotes[id] || "No notes provided";
    try {
      const response = await fetch(
        `http://localhost:5127/api/DoctorDashboard/consult/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ notes })
        }
      );

      if (!response.ok) throw new Error("Failed to update consultation");


      await fetchAppointments(); // ✅ Refresh after update
      setConsultationNotes((prev) => ({ ...prev, [id]: "" }));
    } catch (error) {
      console.error("Error completing appointment:", error);
      alert("Failed to confirm appointment.");
    }
  };

  const handleCancel = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5127/api/DoctorDashboard/cancel/${id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!response.ok) throw new Error("Failed to cancel appointment");

      await fetchAppointments(); // ✅ Refresh after cancel
    } catch (error) {
      console.error("Error cancelling appointment:", error);
      alert("Failed to cancel appointment.");
    }
  };

  const handleReschedule = (id) => {
    setRescheduleId(id);
  };

  const confirmReschedule = async () => {
    try {
      const response = await fetch(
        `http://localhost:5127/api/DoctorDashboard/reschedule/${rescheduleId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ date: newDate, time: newTime })
        }
      );

      if (!response.ok) throw new Error("Failed to reschedule");
      // setRescheduledIds((prev) => [...prev, rescheduleId]);
      await fetchAppointments(); // ✅ Refresh after reschedule
      setRescheduleId(null);
      setNewDate("");
      setNewTime("");
    } catch (error) {
      console.error("Error rescheduling appointment:", error);
      alert("Failed to reschedule appointment.");
    }
  };

  const filteredAppointments = filteredDate
    ? appointments.filter((appt) => appt.date === filteredDate)
    : appointments;

  const todayDate = new Date().toISOString().split("T")[0];

  return (
    <>
      <Header />
      <div className="dashboard-container">
        <h2>Welcome Dr. {currentUser.name}</h2>
        <p><strong>Specialization:</strong> {currentUser.specialization}</p>

        <div className="filter-section">
          <label>Filter by Date:</label>
          <input
            type="date"
            value={filteredDate}
            onChange={(e) => setFilteredDate(e.target.value)}
          />
        </div>

        <div className="appointments-list">
          <h3>Manage Appointments</h3>
          {filteredAppointments.length === 0 ? (
            <p>No appointments found.</p>
          ) : (
            <ul>
              {filteredAppointments.map((appt) => (
                <li key={appt.id} className={`appointment-card ${appt.status.toLowerCase()}`}>
                  <p><strong>Patient:</strong> {appt.patientName}</p>
                  <p><strong>Date:</strong> {appt.date}</p>
                  <p><strong>Time:</strong> {appt.time}</p>
                  <p><strong>Status:</strong> {appt.status}</p>
                  <p><strong>Symptoms:</strong> {appt.symptoms || "Not provided"}</p>
                  <p><strong>Consultation:</strong> {appt.consultation || "Not yet provided"}</p>

                  {/* {appt.status === "Rescheduled" && (
                    <p className="status-note">📅 You rescheduled this appointment. Waiting for patient to respond.</p>
                  )} */}

                  {appt.status === "PatientRescheduled" && (
                    <p className="status-note">📅 Patient has rescheduled this appointment. You may now confirm, cancel, or reschedule.</p>
                  )}

                  {appt.status === "Accepted" && (
                    <p className="status-note accepted">✅ Patient accepted the rescheduled appointment.</p>
                  )}

                  
                  {["Pending", "Rescheduled", "PatientRescheduled"].includes(appt.status) &&(
              
                    <>
                    <div className="consultation-field">
                        <label>Consultation Notes:</label>
                        <textarea
                          rows="3"
                          placeholder="Suggest medicines or advice"
                          value={consultationNotes[appt.id] || ""}
                          onChange={(e) =>
                            setConsultationNotes((prev) => ({
                              ...prev,
                              [appt.id]: e.target.value,
                            }))
                          }
                        />
                      </div> 
                   

                      <div className="action-buttons">
                        <button onClick={() => handleComplete(appt.id)}>Confirm</button>
                        <button onClick={() => handleCancel(appt.id)}>Cancel</button>
                        <button onClick={() => handleReschedule(appt.id)}>Reschedule</button>
                      </div>
                    </>
                  )}

                  {rescheduleId === appt.id && (
                    <div className="reschedule-form">
                       <div className="input-group">
                                    <label htmlFor="date">📅 Select Date</label>
                                    <input
                                      type="date"
                                      id="date"
                                      value={newDate}
                                      min={todayDate}
                                      onChange={(e) => setNewDate(e.target.value)}
                                    />
                                  </div>
                      
                                  <div className="input-group">
                                    <label>⏰ Select Time</label>
                                    <TimePicker
                                      onChange={setNewTime}
                                      value={newTime}
                                      format="hh:mm a"
                                      disableClock={false}
                                      clearIcon={null}
                                    />
                                  </div>
                     
                      <button onClick={confirmReschedule}>Confirm</button>
                    </div>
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

export default DoctorDashboard;
