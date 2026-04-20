export default function Switch({ value, onToggle, label }) {
  return (
    <div className="switch">
      <p>{label}</p>
      <div className="toggle" onClick={onToggle}>
        <div className={`knob ${value ? "on" : ""}`}></div>
      </div>
      <span>{value ? "ON" : "OFF"}</span>
    </div>
  );
}