import { useState } from "react";
import ClassBox from "./components/ClassBox";
import Form from "./components/Form";
import { generateJavaCode } from "./utils/generateCode";

export default function App() {
  const [data, setData] = useState({
    className: "Student",
    attributes: ["int studId", "String studName", "int age"],
    methods: ["learn", "do"],
  });

  const code = generateJavaCode(
    data.className,
    data.attributes,
    data.methods
  );

  return (
    <div className="container">
      <h1>UML to Java Generator</h1>

      <Form setData={setData} />

      <div className="workspace">
        <ClassBox {...data} />

        <pre className="code">{code}</pre>
      </div>
    </div>
  );
}