import { useState } from "react";

export default function InputPanel({ onGenerate }) {
  const [name, setName] = useState("Student");
  const [attr, setAttr] = useState("int id,String name");
  const [meth, setMeth] = useState("learn,doWork");

  const handle = () => {
    onGenerate({
      name,
      attributes: attr.split(",").map(a => a.trim()).filter(Boolean),
      methods: meth.split(",").map(m => m.trim()).filter(Boolean),
    });
  };

  return (
    <div className="panel">
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Class Name" />
      <input value={attr} onChange={e => setAttr(e.target.value)} placeholder="Attributes (int id,String name)" />
      <input value={meth} onChange={e => setMeth(e.target.value)} placeholder="Methods (learn,doWork)" />

      <button onClick={handle}>Generate</button>
    </div>
  );
}