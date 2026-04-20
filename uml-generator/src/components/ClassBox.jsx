import Draggable from "react-draggable";

export default function ClassBox({ name, attributes, methods }) {
  return (
    <Draggable>
      <div className="classBox">
        <div className="title">{name}</div>

        <div className="section">
          {attributes.map((a, i) => (
            <p key={i}>+ {a}</p>
          ))}
        </div>

        <div className="section">
          {methods.map((m, i) => (
            <p key={i}>+ {m}()</p>
          ))}
        </div>
      </div>
    </Draggable>
  );
}