export default function Bulb({ isOn }) {
  return (
    <div
      className="bulb"
      style={{
        backgroundColor: isOn ? "yellow" : "#555",
        boxShadow: isOn ? "0 0 25px yellow" : "none",
      }}
    />
  );
}