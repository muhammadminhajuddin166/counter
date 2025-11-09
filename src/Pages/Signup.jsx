import React, { useState } from "react";
import { href } from "react-router-dom";
import { Link } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    alert(`Account Created for: ${name}`);
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSignup}>
        <h2 style={styles.title}>Create Your Account</h2>
        <p style={styles.subtitle}>Join us today and get started!</p>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Full Name</label>
          <input 
            type="text"
            placeholder="Enter your full name"
            style={styles.input}
            value={name}
            onChange={(e) => setName(e.target.value)}
            require
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            style={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
         <Link to="/counter" ><button to style={styles.button} type="submit">Sign Up </button></Link>
        

        <p style={styles.footerText}>
          Already have an account? <a href="/login" style={styles.link}>Log In</a>
        </p>
      </form>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    fontFamily: "'Roboto', sans-serif",
    padding: "1rem",
  },
  form: {
    background: "#ffffff",
    padding: "2.5rem",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
  },
  title: {
    margin: "0",
    fontSize: "2rem",
    fontWeight: "bold",
    color: "#333",
  },
  subtitle: {
    margin: "0",
    fontSize: "1rem",
    color: "#666",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    textAlign: "left",
  },
  label: {
    marginBottom: "0.5rem",
    fontSize: "0.9rem",
    fontWeight: "500",
    color: "#333",
  },
  input: {
    padding: "0.8rem",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "1rem",
    transition: "border-color 0.3s ease",
    outline: "none",
  },
  button: {
    padding: "0.8rem",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    border: "none",
    color: "#fff",
    borderRadius: "8px",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  footerText: {
    margin: "0",
    fontSize: "0.9rem",
    color: "#666",
  },
  link: {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "bold",
    transition: "color 0.3s ease",
  },
};

// Add hover effects via CSS (if using external stylesheets)
const hoverStyles = `
  input:focus {
    border-color: #667eea;
  }
  button:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
  a:hover {
    color: #764ba2;
  }
`;

// Inject hover styles if needed (optional, for inline styles)
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = hoverStyles;
  document.head.appendChild(styleSheet);
}

export default Signup;
