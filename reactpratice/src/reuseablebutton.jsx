function CustomButton({ label, color, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{ backgroundColor: color, color: "white", padding: "8px 16px", border: "none", margin: "4px" }}
    >
      {label}
    </button>
  );
}

export default function App() {
  return (
    <div>
      <CustomButton label="Save" color="green" onClick={() => alert("Saved!")} />
      <CustomButton label="Delete" color="red" onClick={() => alert("Deleted!")} />
    </div>
  );
}