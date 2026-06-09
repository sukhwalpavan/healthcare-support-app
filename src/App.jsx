import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "Patient",
    support: "",
    message: "",
  });

  const [records, setRecords] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [summary, setSummary] = useState("");

  useEffect(() => {
    const savedRecords = JSON.parse(localStorage.getItem("healthcareRecords")) || [];
    setRecords(savedRecords);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const generateSummary = (data) => {
    return `${data.fullName} registered as a ${data.role}. They mentioned: "${data.support}". NGO team can contact them at ${data.phone} or ${data.email}.`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newRecord = {
      ...formData,
      id: Date.now(),
      date: new Date().toLocaleString(),
    };

    const updatedRecords = [newRecord, ...records];

    setRecords(updatedRecords);
    localStorage.setItem("healthcareRecords", JSON.stringify(updatedRecords));

    const aiSummary = generateSummary(newRecord);
    setSummary(aiSummary);
    setSubmitted(true);

    setFormData({
      fullName: "",
      email: "",
      phone: "",
      role: "Patient",
      support: "",
      message: "",
    });
  };

  const clearRecords = () => {
    localStorage.removeItem("healthcareRecords");
    setRecords([]);
    setSubmitted(false);
    setSummary("");
  };

  return (
    <div className="app">
      <header className="hero">
        <h1>HealthCare Support Connect</h1>
        <p>
          A simple healthcare support web app for NGOs to collect patient and
          volunteer details.
        </p>
      </header>

      <main className="container">
        <section className="card">
          <h2>Patient / Volunteer Registration</h2>

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />

            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <label>Select Role</label>
            <select name="role" value={formData.role} onChange={handleChange}>
              <option value="Patient">Patient</option>
              <option value="Volunteer">Volunteer</option>
            </select>

            <label>Support Needed / Volunteer Skills</label>
            <input
              type="text"
              name="support"
              placeholder="Example: Medicine help, blood donation, transport"
              value={formData.support}
              onChange={handleChange}
              required
            />

            <label>Message</label>
            <textarea
              name="message"
              placeholder="Write your message here"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              required
            ></textarea>

            <button type="submit">Submit Request</button>
          </form>
        </section>

        <section className="card info-card">
          <h2>AI / Automation Concept</h2>
          <p>
            After form submission, this app creates an AI-style summary for NGO
            staff. In future, this can be connected with a chatbot to answer
            common healthcare FAQs.
          </p>

          {submitted && (
            <div className="success-box">
              <h3>Auto Response</h3>
              <p>
                Thank you for submitting your details. Our NGO support team will
                contact you soon.
              </p>

              <h3>AI Summary</h3>
              <p>{summary}</p>
            </div>
          )}
        </section>

        <section className="card records-card">
          <div className="records-header">
            <h2>Submitted Records</h2>
            {records.length > 0 && (
              <button className="clear-btn" onClick={clearRecords}>
                Clear Records
              </button>
            )}
          </div>

          {records.length === 0 ? (
            <p>No records submitted yet.</p>
          ) : (
            <div className="records-list">
              {records.map((record) => (
                <div className="record" key={record.id}>
                  <h3>{record.fullName}</h3>
                  <p>
                    <strong>Role:</strong> {record.role}
                  </p>
                  <p>
                    <strong>Email:</strong> {record.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {record.phone}
                  </p>
                  <p>
                    <strong>Support / Skills:</strong> {record.support}
                  </p>
                  <p>
                    <strong>Message:</strong> {record.message}
                  </p>
                  <p className="date">{record.date}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>Created for Healthcare NGO Internship Assignment</p>
      </footer>
    </div>
  );
}

export default App;