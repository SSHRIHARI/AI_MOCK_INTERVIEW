function RoleSelection({ token, setRole }) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Select Role</h2>

        <button onClick={() => setRole("java")} style={styles.button}>
          Java
        </button>

        <button onClick={() => setRole("python")} style={styles.button}>
          Python
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a"
  },
  card: {
    background: "#1e293b",
    padding: "30px",
    borderRadius: "12px",
    textAlign: "center"
  },
  button: {
    margin: "10px",
    padding: "10px 20px",
    cursor: "pointer"
  }
};

export default RoleSelection;