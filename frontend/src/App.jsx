import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Fetch the customer list from our backend engine
  const fetchCustomers = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/customers");
      // Handle array format differences safely
      setCustomers(res.data.customers || res.data);
    } catch (err) {
      console.error("Error connecting to backend engine:", err);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Submit a new customer form to our backend engine
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5001/api/customers", { name, email, phone });
      setName("");
      setEmail("");
      setPhone("");
      fetchCustomers(); // Refresh the list automatically
      alert("Customer added to MongoDB! 🎉");
    } catch (err) {
      alert("Failed to add customer. Ensure backend is running on port 5001!");
    }
  };

  // Basic styling object for simple rendering
  const styles = {
    container: { maxWidth: "600px", margin: "30px auto", padding: "20px", fontFamily: "Arial", backgroundColor: "#fff", borderRadius: "8px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" },
    input: { width: "100%", padding: "10px", margin: "10px 0", boxSizing: "border-box", borderRadius: "4px", border: "1px solid #ccc" },
    button: { backgroundColor: "#28a745", color: "white", padding: "10px", border: "none", borderRadius: "4px", cursor: "pointer", width: "100%", fontSize: "16px" },
    card: { background: "#f8f9fa", padding: "12px", margin: "10px 0", borderLeft: "5px solid #007bff", borderRadius: "4px" }
  };

  return (
    <div style={styles.container}>
      <h2>🚗 Vehicle Service Management Dashboard</h2>
      
      <form onSubmit={handleSubmit}>
        <h3>Add New Customer</h3>
        <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required style={styles.input} />
        <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.input} />
        <input type="text" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} required style={styles.input} />
        <button type="submit" style={styles.button}>Save Customer</button>
      </form>

      <h3>Registered Customers</h3>
      {customers.length === 0 ? <p>No customers registered yet.</p> : (
        customers.map((c) => (
          <div key={c._id} style={styles.card}>
            <strong>{c.name}</strong> — {c.email} ({c.phone})
          </div>
        ))
      )}
    </div>
  );
}

export default App;
