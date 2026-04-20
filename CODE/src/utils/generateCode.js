export function generateJavaCode(className, attributes, methods) {
  if (!className) return "";

  let code = `class ${className} {\n`;

  attributes.forEach((attr) => {
    if (attr.trim() !== "") {
      code += `  public ${attr};\n`;
    }
  });

  code += "\n";

  methods.forEach((method) => {
    if (method.trim() !== "") {
      code += `  public void ${method}() {\n  }\n\n`;
    }
  });

  code += "}";

  return code;
}