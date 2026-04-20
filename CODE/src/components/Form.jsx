import { useState } from "react";

export default function Form({ setData }) {
  const [className, setClassName] = useState("Student");
  const [attributes, setAttributes] = useState("");
  const [methods, setMethods] = useState("");

  const handleSubmit = () => {
    setData({
  className,
  attributes: attributes.split(",").filter(a => a.trim() !== ""),
  methods: methods.split(",").filter(m => m.trim() !== ""),
    });
  };

  return (
    <div className="form">
      <input
        placeholder="Class Name"
        value={className}
        onChange={(e) => setClassName(e.target.value)}
      />

      <input
        placeholder="Attributes (int id,String name)"
        onChange={(e) => setAttributes(e.target.value)}
      />

      <input
        placeholder="Methods (learn,doWork)"
        onChange={(e) => setMethods(e.target.value)}
      />

      <button onClick={handleSubmit}>Generate</button>
    </div>
  );
}