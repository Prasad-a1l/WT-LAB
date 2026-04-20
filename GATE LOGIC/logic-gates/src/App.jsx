import { useState } from "react";
import Switch from "./components/Switch";
import Bulb from "./components/Bulb";
import GateVisual from "./components/GateVisual";
import { gates } from "./logic/gates";

export default function App() {
  const [gateType, setGateType] = useState("AND");
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);

  const isUnary = gateType === "NOT";

  const output = isUnary
    ? gates[gateType](a)
    : gates[gateType](a, b);

  return (
    <div className="container">
      <h1>Logic Gate Simulator</h1>

      <select value={gateType} onChange={(e) => setGateType(e.target.value)}>
        <option>AND</option>
        <option>OR</option>
        <option>NOT</option>
        <option>NAND</option>
        <option>NOR</option>
      </select>

      <div className="circuit">
        {/* Inputs */}
        <div className="inputs">
          <Switch label="A" value={a} onToggle={() => setA(!a)} />
          {!isUnary && (
            <Switch label="B" value={b} onToggle={() => setB(!b)} />
          )}
        </div>

        {/* Gate + wires */}
        <GateVisual
          type={gateType}
          inputA={a}
          inputB={b}
          output={output}
        />

        {/* Output */}
        <div className="output">
          <Bulb isOn={output} />
          <p>{output ? "1 (TRUE)" : "0 (FALSE)"}</p>
        </div>
      </div>
    </div>
  );
}