import Draggable from "react-draggable";

export default function ClassBox({ className, attributes, methods }) {
  return (
    <Draggable>
      <div className="class-box">
        <div className="title">{className}</div>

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