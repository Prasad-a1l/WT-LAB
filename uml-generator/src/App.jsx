import { useState } from "react";

export default function App() {
  const [className, setClassName] = useState("Student");

  const [attributes, setAttributes] = useState([]);
  const [methods, setMethods] = useState([]);

  const [attr, setAttr] = useState({ access: "public", type: "", name: "" });
  const [method, setMethod] = useState({ access: "public", name: "" });

  // Add Attribute
  const addAttribute = () => {
    if (!attr.type || !attr.name) return;
    setAttributes([...attributes, attr]);
    setAttr({ access: "public", type: "", name: "" });
  };

  // Delete Attribute
  const deleteAttr = (index) => {
    setAttributes(attributes.filter((_, i) => i !== index));
  };

  // Add Method
  const addMethod = () => {
    if (!method.name) return;
    setMethods([...methods, method]);
    setMethod({ access: "public", name: "" });
  };

  // Delete Method
  const deleteMethod = (index) => {
    setMethods(methods.filter((_, i) => i !== index));
  };

  // Symbol mapping
  const getSymbol = (access) => {
    if (access === "public") return "+";
    if (access === "private") return "-";
    if (access === "protected") return "#";
  };

  // Generate Java Code
  const generateCode = () => {
    let code = `class ${className} {\n\n`;

    attributes.forEach((a) => {
      code += `  ${a.access} ${a.type} ${a.name};\n`;
    });

    code += "\n";

    methods.forEach((m) => {
      code += `  ${m.access} void ${m.name}() {\n  }\n\n`;
    });

    code += "}";

    return code;
  };

  return (
    <div className="container">
      <h1>UML Class Generator</h1>

      <div className="layout">
        {/* LEFT PANEL */}
        <div className="panel">
          <input
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            placeholder="Class Name"
          />

          <h3>Add Attribute</h3>
          <select
            value={attr.access}
            onChange={(e) =>
              setAttr({ ...attr, access: e.target.value })
            }
          >
            <option value="public">+</option>
            <option value="private">-</option>
            <option value="protected">#</option>
          </select>

          <input
            placeholder="Type (int)"
            value={attr.type}
            onChange={(e) =>
              setAttr({ ...attr, type: e.target.value })
            }
          />

          <input
            placeholder="Name (id)"
            value={attr.name}
            onChange={(e) =>
              setAttr({ ...attr, name: e.target.value })
            }
          />

          <button onClick={addAttribute}>Add</button>

          <h3>Add Method</h3>
          <select
            value={method.access}
            onChange={(e) =>
              setMethod({ ...method, access: e.target.value })
            }
          >
            <option value="public">+</option>
            <option value="private">-</option>
            <option value="protected">#</option>
          </select>

          <input
            placeholder="Method Name (learn)"
            value={method.name}
            onChange={(e) =>
              setMethod({ ...method, name: e.target.value })
            }
          />

          <button onClick={addMethod}>Add</button>
        </div>

        {/* RIGHT SIDE */}
        <div className="output">
          {/* UML BOX */}
          <div className="uml">
            <div className="title">{className}</div>

            <div className="section">
              {attributes.map((a, i) => (
                <div key={i} className="row">
                  <span>
                    {getSymbol(a.access)} {a.type} {a.name}
                  </span>
                  <button onClick={() => deleteAttr(i)}>❌</button>
                </div>
              ))}
            </div>

            <div className="section">
              {methods.map((m, i) => (
                <div key={i} className="row">
                  <span>
                    {getSymbol(m.access)} {m.name}()
                  </span>
                  <button onClick={() => deleteMethod(i)}>❌</button>
                </div>
              ))}
            </div>
          </div>

          {/* CODE */}
          <pre className="code">{generateCode()}</pre>
        </div>
      </div>
    </div>
  );
}