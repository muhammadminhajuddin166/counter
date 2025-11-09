import React, { useReducer } from "react";

const INCREMENT = "increment";
const DECREMENT = "decrement";
const RESET = "reset";

function counterReducer(state, action) {
  switch (action.type) {
    case INCREMENT:
      return { count: state.count + 1 };
    case DECREMENT:
      return { count: state.count - 1 };
    case RESET:
      return { count: 0 };
    default:
      return state;
  }
}

function Counter() {
  const initialState = { count: 0 };
  const [state, dispatch] = useReducer(counterReducer, initialState);

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.heading}>React Counter</h2>
        <p style={styles.subtitle}>Keep track of your counts with ease</p>
        <div style={styles.countContainer}>
          <span style={styles.count}>{state.count}</span>
        </div>

        <div style={styles.buttonContainer}>
          <button
            style={{ ...styles.button, ...styles.incrementButton }}
            onClick={() => dispatch({ type: INCREMENT })}
            aria-label="Increment count"
          >
            INCREMENT
          </button>

          <button
            style={{ ...styles.button, ...styles.decrementButton }}
            onClick={() => dispatch({ type: DECREMENT })}
            aria-label="Decrement count"
          >
            DECREMENT
          </button>

          <button
            style={{ ...styles.button, ...styles.resetButton }}
            onClick={() => dispatch({ type: RESET })}
            aria-label="Reset count"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    fontFamily: "'Roboto', sans-serif",
    padding: "1rem",
  },
  card: {
    background: "rgba(255, 255, 255, 0.95)",
    padding: "3rem",
    borderRadius: "20px",
    boxShadow: "0 15px 35px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    maxWidth: "400px",
    width: "100%",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
  },
  heading: {
    margin: "0 0 0.5rem 0",
    fontSize: "2.5rem",
    fontWeight: "bold",
    color: "#333",
  },
  subtitle: {
    margin: "0 0 2rem 0",
    fontSize: "1.1rem",
    color: "#666",
  },
  countContainer: {
    marginBottom: "2rem",
  },
  count: {
    fontSize: "4rem",
    fontWeight: "bold",
    color: "#667eea",
    textShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  },
  buttonContainer: {
    display: "flex",
    gap: "1rem",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  button: {
    padding: "1rem 2rem",
    border: "none",
    color: "#fff",
    borderRadius: "12px",
    fontSize: "1.2rem",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease",
    minWidth: "80px",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
  },
  incrementButton: {
    background: "linear-gradient(135deg, #28a745, #20c997)",
  },
  decrementButton: {
    background: "linear-gradient(135deg, #dc3545, #fd7e14)",
  },
  resetButton: {
    background: "linear-gradient(135deg, #007bff, #6610f2)",
  },
};

// Add hover and active effects via CSS
const hoverStyles = `
  .incrementButton:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(40, 167, 69, 0.4);
  }
  .decrementButton:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(220, 53, 69, 0.4);
  }
  .resetButton:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(0, 123, 255, 0.4);
  }
  button:active {
    transform: translateY(0);
  }
`;

// Inject styles if needed
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = hoverStyles;
  document.head.appendChild(styleSheet);
}

export default Counter;
