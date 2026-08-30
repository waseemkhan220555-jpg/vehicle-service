import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  // Application Data States
  const [customers, setCustomers] = useState([]);
  const [vehicles, setVehicles] = useState([]);

  // Customer Input Fields State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Vehicle Input Fields State
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [plateNumber, setPlateNumber] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");

  // Fetch all core datasets from our API server engine
  const fetchData = async () => {
    try {
      const custRes = await axios.get("http://localhost:5001/api/customers");
      setCustomers(custRes.data.customers || custRes.data);

      const vehRes = await axios.get("http://localhost:5001/api/vehicles");
      setVehicles(vehRes.data);
    } catch (err) {
      console.error("Error communicating with backend modules:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Submit new Customer profile record
  const handleCustomerSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5001/api/customers", { name, email, phone });
      setName(""); setEmail(""); setPhone("");
      fetchData();
      alert("Customer logged successfully! 🎉");
    } catch (err) {
      alert("Failed to append customer profile.");
    }
  };

  // Submit new Vehicle relational record
  const handleVehicleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCustomer) return alert("Please select a target customer profile first!");
    try {
      await axios.post("http://localhost:5001/api/vehicles", {
        customer: selectedCustomer,
        plateNumber,
        make,
        model,
        year: Number(year)
      });
      setPlateNumber(""); setMake(""); setModel(""); setYear("");
      fetchData();
      alert("Vehicle registered to customer database! 🚗");
    } catch (err) {
      alert("Failed to link vehicle asset. Verify unique plate values.");
    }
  };

  const styles = {
    container: { maxWidth: "800px", margin: "20px auto", padding: "20px", fontFamily: "Arial", color: "#333" },
    grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" },
    card: { background: "#fff", padding: "20px", borderRadius: "8px", boxShadow: "0 4px 8px rgba(0,0,0,0.05)", border: "1px solid #eee" },
    input: { width: "100%", padding: "10px", margin: "8px 0", boxSizing: "border-box", borderRadius: "4px", border: "1px solid #ccc" },
    button: { backgroundColor: "#28a745", color: "white", padding: "11px", border: "none", borderRadius: "4px", cursor: "pointer", width: "100%", fontSize: "15px", fontWeight: "bold" },
    listCard: { background: "#f8f9fa", padding: "12px", margin: "8px 0", borderLeft: "5px solid #007bff", borderRadius: "4px" }
  };

  return (
    <div style={styles.container}>
      <h2 style={{ textAlign: "center" }}>🚗 Vehicle Service Management Center</h2>
      
      <div style={styles.grid}>
        {/* CUSTOMER PANEL CREATOR */}
        <div style={styles.card}>
          <h3>Add New Profile</h3>
          <form onSubmit={handleCustomerSubmit}>
            <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required style={styles.input} />
            <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.input} />
            <input type="text" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} required style={styles.input} />
            <button type="submit" style={styles.button}>Save Customer</button>
          </form>
        </div>

        {/* VEHICLE PANEL CREATOR */}
        <div style={styles.card}>
          <h3>Link Vehicle Asset</h3>
          <form onSubmit={handleVehicleSubmit}>
            <select value={selectedCustomer} onChange={(e) => setSelectedCustomer(e.target.value)} required style={styles.input}>
              <option value="">-- Choose Owner --</option>
              {customers.map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
            <input type="text" placeholder="License Plate Number" value={plateNumber} onChange={(e) => setPlateNumber(e.target.value)} required style={styles.input} />
            <input type="text" placeholder="Make (e.g. Toyota)" value={make} onChange={(e) => setMake(e.target.value)} required style={styles.input} />
            <input type="text" placeholder="Model (e.g. Camry)" value={model} onChange={(e) => setModel(e.target.value)} required style={styles.input} />
            <input type="number" placeholder="Production Year" value={year} onChange={(e) => setYear(e.target.value)} style={styles.input} />
            <button type="submit" style={{ ...styles.button, backgroundColor: "#007bff" }}>Register Vehicle</button>
          </form>
        </div>
      </div>

      {/* DATA SUMMARY SECTIONS CONTAINER */}
      <div style={{ marginTop: "30px", ...styles.grid }}>
        <div>
          <h3>Registered Customers ({customers.length})</h3>
          {customers.length === 0 ? <p>Empty profiles catalog.</p> : customers.map((c) => (
            <div key={c._id} style={styles.listCard}>
              <strong>{c.name}</strong> <br />
              <small>{c.email} | {c.phone}</small>
            </div>
          ))}
        </div>

        <div>
          <h3>Vehicles In Fleet ({vehicles.length})</h3>
          {vehicles.length === 0 ? <p>No vehicle assets tracked.</p> : vehicles.map((v) => (
            <div key={v._id} style={{ ...styles.listCard, borderLeftColor: "#28a745" }}>
              <strong>{v.make} {v.model} ({v.year || "N/A"})</strong> <br />
              <small>Plate: {v.plateNumber}</small> <br />
              <small style={{ color: "#666" }}>Owner: {v.customer?.name || "Unknown Profile"}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
