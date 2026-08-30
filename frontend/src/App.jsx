import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API = "http://localhost:5001/api";

function App() {
  const [customers, setCustomers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [plateNumber, setPlateNumber] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");

  const [selectedVehicle, setSelectedVehicle] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [cost, setCost] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  // ================= FETCH DATA =================

  const fetchData = async () => {
    try {
      setLoading(true);

      const [customerRes, vehicleRes, serviceRes] =
        await Promise.all([
          axios.get(`${API}/customers`),
          axios.get(`${API}/vehicles`),
          axios.get(`${API}/services`),
        ]);

      setCustomers(
        customerRes.data.customers || customerRes.data || []
      );

      setVehicles(
        vehicleRes.data.vehicles || vehicleRes.data || []
      );

      setBookings(
        serviceRes.data.services || serviceRes.data || []
      );
    } catch (error) {
      console.error("Backend connection error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ================= CUSTOMER =================

  const handleCustomerSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${API}/customers`, {
        name,
        email,
        phone,
      });

      setName("");
      setEmail("");
      setPhone("");

      await fetchData();

      alert("Customer added successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to add customer.");
    }
  };

  // ================= VEHICLE =================

  const handleVehicleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedCustomer) {
      alert("Please select a customer.");
      return;
    }

    try {
      await axios.post(`${API}/vehicles`, {
        customer: selectedCustomer,
        plateNumber,
        make,
        model,
        year: year ? Number(year) : undefined,
      });

      setSelectedCustomer("");
      setPlateNumber("");
      setMake("");
      setModel("");
      setYear("");

      await fetchData();

      alert("Vehicle registered successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to register vehicle.");
    }
  };

  // ================= SERVICE =================

  const handleBookingSubmit = async (e) => {
    e.preventDefault();

    if (!selectedVehicle) {
      alert("Please select a vehicle.");
      return;
    }

    try {
      await axios.post(`${API}/services`, {
        vehicle: selectedVehicle,
        serviceType,
        cost: Number(cost),
        bookingDate,
        description,
      });

      setSelectedVehicle("");
      setServiceType("");
      setCost("");
      setBookingDate("");
      setDescription("");

      await fetchData();

      alert("Service booking created successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to create service booking.");
    }
  };

  // ================= STATISTICS =================

  const totalRevenue = useMemo(() => {
    return bookings.reduce(
      (total, booking) => total + Number(booking.cost || 0),
      0
    );
  }, [bookings]);

  // ================= SEARCH =================

  const filteredCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.email} ${customer.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredVehicles = vehicles.filter((vehicle) =>
    `${vehicle.make} ${vehicle.model} ${vehicle.plateNumber}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredBookings = bookings.filter((booking) =>
    `${booking.serviceType} ${booking.vehicle?.make || ""} ${
      booking.vehicle?.model || ""
    } ${booking.vehicle?.plateNumber || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // ================= STYLES =================

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f1f5f9",
      fontFamily: "Arial, sans-serif",
      color: "#1e293b",
    },

    header: {
      background:
        "linear-gradient(135deg, #0f172a, #1e3a8a, #2563eb)",
      color: "white",
      padding: "25px 40px",
      boxShadow: "0 5px 20px rgba(0,0,0,0.15)",
    },

    headerInner: {
      maxWidth: "1300px",
      margin: "auto",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "20px",
      flexWrap: "wrap",
    },

    logo: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },

    logoIcon: {
      width: "50px",
      height: "50px",
      background: "rgba(255,255,255,0.15)",
      borderRadius: "14px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "26px",
    },

    title: {
      margin: 0,
      fontSize: "25px",
    },

    subtitle: {
      margin: "5px 0 0",
      opacity: 0.75,
      fontSize: "13px",
    },

    refreshButton: {
      background: "rgba(255,255,255,0.15)",
      color: "white",
      border: "1px solid rgba(255,255,255,0.3)",
      padding: "11px 18px",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "bold",
    },

    container: {
      maxWidth: "1300px",
      margin: "auto",
      padding: "30px 20px",
    },

    stats: {
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "20px",
      marginBottom: "30px",
    },

    statCard: {
      background: "white",
      padding: "22px",
      borderRadius: "16px",
      boxShadow:
        "0 5px 20px rgba(15,23,42,0.06)",
      border: "1px solid #e2e8f0",
    },

    statIcon: {
      fontSize: "25px",
      marginBottom: "12px",
    },

    statTitle: {
      fontSize: "13px",
      color: "#64748b",
      marginBottom: "7px",
    },

    statValue: {
      fontSize: "28px",
      fontWeight: "bold",
      color: "#0f172a",
    },

    searchBox: {
      background: "white",
      padding: "15px",
      borderRadius: "14px",
      marginBottom: "25px",
      boxShadow:
        "0 4px 15px rgba(15,23,42,0.05)",
    },

    searchInput: {
      width: "100%",
      padding: "13px 16px",
      border: "1px solid #cbd5e1",
      borderRadius: "10px",
      fontSize: "15px",
      outline: "none",
      boxSizing: "border-box",
    },

    formsGrid: {
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "22px",
      marginBottom: "35px",
    },

    card: {
      background: "white",
      padding: "25px",
      borderRadius: "18px",
      boxShadow:
        "0 5px 20px rgba(15,23,42,0.06)",
      border: "1px solid #e2e8f0",
    },

    cardHeader: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      marginBottom: "20px",
    },

    cardIcon: {
      width: "42px",
      height: "42px",
      borderRadius: "11px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "20px",
      background: "#eff6ff",
    },

    cardTitle: {
      margin: 0,
      fontSize: "18px",
    },

    input: {
      width: "100%",
      padding: "12px",
      marginBottom: "12px",
      border: "1px solid #cbd5e1",
      borderRadius: "9px",
      boxSizing: "border-box",
      fontSize: "14px",
      outline: "none",
    },

    button: {
      width: "100%",
      padding: "13px",
      border: "none",
      borderRadius: "9px",
      color: "white",
      fontWeight: "bold",
      cursor: "pointer",
      fontSize: "14px",
    },

    sectionTitle: {
      marginBottom: "20px",
      fontSize: "21px",
    },

    recordsGrid: {
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "22px",
    },

    listCard: {
      background: "#f8fafc",
      padding: "17px",
      marginBottom: "12px",
      borderRadius: "12px",
      border: "1px solid #e2e8f0",
    },

    badge: {
      display: "inline-block",
      padding: "5px 9px",
      borderRadius: "20px",
      fontSize: "11px",
      fontWeight: "bold",
      marginTop: "7px",
      background: "#dcfce7",
      color: "#166534",
    },

    empty: {
      padding: "25px",
      textAlign: "center",
      color: "#94a3b8",
      background: "#f8fafc",
      borderRadius: "12px",
    },

    footer: {
      marginTop: "40px",
      padding: "25px",
      textAlign: "center",
      background: "#0f172a",
      color: "#94a3b8",
      fontSize: "13px",
    },
  };

  return (
    <div style={styles.page}>

      {/* HEADER */}

      <header style={styles.header}>
        <div style={styles.headerInner}>

          <div style={styles.logo}>

            <div style={styles.logoIcon}>
              🚘
            </div>

            <div>
              <h1 style={styles.title}>
                AutoCare Pro
              </h1>

              <p style={styles.subtitle}>
                Vehicle Service Management Dashboard
              </p>
            </div>

          </div>

          <button
            style={styles.refreshButton}
            onClick={fetchData}
          >
            {loading
              ? "⏳ Loading..."
              : "↻ Refresh Data"}
          </button>

        </div>
      </header>

      <main style={styles.container}>

        {/* STATISTICS */}

        <div style={styles.stats}>

          <div style={styles.statCard}>
            <div style={styles.statIcon}>👥</div>

            <div style={styles.statTitle}>
              TOTAL CUSTOMERS
            </div>

            <div style={styles.statValue}>
              {customers.length}
            </div>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statIcon}>🚗</div>

            <div style={styles.statTitle}>
              REGISTERED VEHICLES
            </div>

            <div style={styles.statValue}>
              {vehicles.length}
            </div>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statIcon}>🔧</div>

            <div style={styles.statTitle}>
              SERVICE JOBS
            </div>

            <div style={styles.statValue}>
              {bookings.length}
            </div>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statIcon}>💰</div>

            <div style={styles.statTitle}>
              TOTAL SERVICE VALUE
            </div>

            <div style={styles.statValue}>
              ${totalRevenue.toLocaleString()}
            </div>
          </div>

        </div>

        {/* SEARCH */}

        <div style={styles.searchBox}>

          <input
            type="text"
            placeholder="🔍 Search customers, vehicles, service jobs..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            style={styles.searchInput}
          />

        </div>

        {/* FORMS */}

        <div style={styles.formsGrid}>

          {/* CUSTOMER */}

          <div style={styles.card}>

            <div style={styles.cardHeader}>

              <div style={styles.cardIcon}>
                👤
              </div>

              <div>
                <h3 style={styles.cardTitle}>
                  Add Customer
                </h3>

                <small>
                  Register a new customer
                </small>
              </div>

            </div>

            <form onSubmit={handleCustomerSubmit}>

              <input
                style={styles.input}
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                required
              />

              <input
                style={styles.input}
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />

              <input
                style={styles.input}
                type="text"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
                required
              />

              <button
                type="submit"
                style={{
                  ...styles.button,
                  background:
                    "linear-gradient(135deg,#2563eb,#1d4ed8)",
                }}
              >
                + Add Customer
              </button>

            </form>

          </div>

          {/* VEHICLE */}

          <div style={styles.card}>

            <div style={styles.cardHeader}>

              <div style={styles.cardIcon}>
                🚙
              </div>

              <div>
                <h3 style={styles.cardTitle}>
                  Register Vehicle
                </h3>

                <small>
                  Connect vehicle with owner
                </small>
              </div>

            </div>

            <form onSubmit={handleVehicleSubmit}>

              <select
                style={styles.input}
                value={selectedCustomer}
                onChange={(e) =>
                  setSelectedCustomer(e.target.value)
                }
                required
              >
                <option value="">
                  Select Vehicle Owner
                </option>

                {customers.map((customer) => (
                  <option
                    key={customer._id}
                    value={customer._id}
                  >
                    {customer.name}
                  </option>
                ))}
              </select>

              <input
                style={styles.input}
                type="text"
                placeholder="License Plate Number"
                value={plateNumber}
                onChange={(e) =>
                  setPlateNumber(e.target.value)
                }
                required
              />

              <input
                style={styles.input}
                type="text"
                placeholder="Vehicle Make"
                value={make}
                onChange={(e) =>
                  setMake(e.target.value)
                }
                required
              />

              <input
                style={styles.input}
                type="text"
                placeholder="Vehicle Model"
                value={model}
                onChange={(e) =>
                  setModel(e.target.value)
                }
                required
              />

              <input
                style={styles.input}
                type="number"
                placeholder="Manufacturing Year"
                value={year}
                onChange={(e) =>
                  setYear(e.target.value)
                }
              />

              <button
                type="submit"
                style={{
                  ...styles.button,
                  background:
                    "linear-gradient(135deg,#16a34a,#15803d)",
                }}
              >
                + Register Vehicle
              </button>

            </form>

          </div>

          {/* SERVICE */}

          <div style={styles.card}>

            <div style={styles.cardHeader}>

              <div style={styles.cardIcon}>
                🛠️
              </div>

              <div>
                <h3 style={styles.cardTitle}>
                  Book Service
                </h3>

                <small>
                  Create a vehicle service order
                </small>
              </div>

            </div>

            <form onSubmit={handleBookingSubmit}>

              <select
                style={styles.input}
                value={selectedVehicle}
                onChange={(e) =>
                  setSelectedVehicle(e.target.value)
                }
                required
              >
                <option value="">
                  Select Vehicle
                </option>

                {vehicles.map((vehicle) => (
                  <option
                    key={vehicle._id}
                    value={vehicle._id}
                  >
                    {vehicle.make} {vehicle.model} -{" "}
                    {vehicle.plateNumber}
                  </option>
                ))}
              </select>

              <input
                style={styles.input}
                type="text"
                placeholder="Service Type"
                value={serviceType}
                onChange={(e) =>
                  setServiceType(e.target.value)
                }
                required
              />

              <input
                style={styles.input}
                type="number"
                placeholder="Service Cost ($)"
                value={cost}
                onChange={(e) =>
                  setCost(e.target.value)
                }
                required
              />

              <input
                style={styles.input}
                type="date"
                value={bookingDate}
                onChange={(e) =>
                  setBookingDate(e.target.value)
                }
                required
              />

              <input
                style={styles.input}
                type="text"
                placeholder="Service Description"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
              />

              <button
                type="submit"
                style={{
                  ...styles.button,
                  background:
                    "linear-gradient(135deg,#ef4444,#dc2626)",
                }}
              >
                + Create Service Job
              </button>

            </form>

          </div>

        </div>

        {/* RECORDS */}

        <h2 style={styles.sectionTitle}>
          📊 Live Management Records
        </h2>

        <div style={styles.recordsGrid}>

          {/* CUSTOMERS */}

          <div style={styles.card}>

            <div style={styles.cardHeader}>

              <div style={styles.cardIcon}>
                👥
              </div>

              <h3 style={styles.cardTitle}>
                Customers ({filteredCustomers.length})
              </h3>

            </div>

            {filteredCustomers.length === 0 ? (

              <div style={styles.empty}>
                No customers found.
              </div>

            ) : (

              filteredCustomers.map((customer) => (

                <div
                  key={customer._id}
                  style={styles.listCard}
                >

                  <strong>
                    {customer.name}
                  </strong>

                  <br />

                  <small>
                    📧 {customer.email}
                  </small>

                  <br />

                  <small>
                    📱 {customer.phone}
                  </small>

                  <br />

                  <span style={styles.badge}>
                    ACTIVE CUSTOMER
                  </span>

                </div>

              ))

            )}

          </div>

          {/* VEHICLES */}

          <div style={styles.card}>

            <div style={styles.cardHeader}>

              <div style={styles.cardIcon}>
                🚗
              </div>

              <h3 style={styles.cardTitle}>
                Vehicles ({filteredVehicles.length})
              </h3>

            </div>

            {filteredVehicles.length === 0 ? (

              <div style={styles.empty}>
                No vehicles found.
              </div>

            ) : (

              filteredVehicles.map((vehicle) => (

                <div
                  key={vehicle._id}
                  style={styles.listCard}
                >

                  <strong>
                    {vehicle.make} {vehicle.model}
                  </strong>

                  <br />

                  <small>
                    🪪 Plate:{" "}
                    <b>{vehicle.plateNumber}</b>
                  </small>

                  <br />

                  <small>
                    📅 Year:{" "}
                    {vehicle.year || "Not specified"}
                  </small>

                  <br />

                  <small>
                    👤 Owner:{" "}
                    {vehicle.customer?.name || "Unknown"}
                  </small>

                  <br />

                  <span
                    style={{
                      ...styles.badge,
                      background: "#dbeafe",
                      color: "#1d4ed8",
                    }}
                  >
                    REGISTERED
                  </span>

                </div>

              ))

            )}

          </div>

          {/* SERVICES */}

          <div style={styles.card}>

            <div style={styles.cardHeader}>

              <div style={styles.cardIcon}>
                🔧
              </div>

              <h3 style={styles.cardTitle}>
                Service Jobs ({filteredBookings.length})
              </h3>

            </div>

            {filteredBookings.length === 0 ? (

              <div style={styles.empty}>
                No service jobs found.
              </div>

            ) : (

              filteredBookings.map((booking) => (

                <div
                  key={booking._id}
                  style={styles.listCard}
                >

                  <strong>
                    {booking.serviceType}
                  </strong>

                  <br />

                  <strong
                    style={{ color: "#dc2626" }}
                  >
                    $
                    {Number(
                      booking.cost || 0
                    ).toLocaleString()}
                  </strong>

                  <br />

                  <small>
                    🚘 Vehicle:{" "}
                    {booking.vehicle?.make ||
                      "Unknown"}{" "}
                    {booking.vehicle?.model || ""}
                  </small>

                  <br />

                  <small>
                    🪪 Plate:{" "}
                    {booking.vehicle?.plateNumber ||
                      "N/A"}
                  </small>

                  <br />

                  <small>
                    📅{" "}
                    {booking.bookingDate
                      ? new Date(
                          booking.bookingDate
                        ).toLocaleDateString()
                      : "No date"}
                  </small>

                  {booking.description && (
                    <>
                      <br />
                      <small>
                        📝 {booking.description}
                      </small>
                    </>
                  )}

                  <br />

                  <span
                    style={{
                      ...styles.badge,
                      background: "#fee2e2",
                      color: "#b91c1c",
                    }}
                  >
                    SERVICE BOOKED
                  </span>

                </div>

              ))

            )}

          </div>

        </div>

      </main>

      {/* FOOTER */}

      <footer style={styles.footer}>
        🚘 AutoCare Pro • Vehicle Service Management System
        <br />
        <span>
          Node.js + Express + MongoDB + React
        </span>
      </footer>

    </div>
  );
}

export default App;