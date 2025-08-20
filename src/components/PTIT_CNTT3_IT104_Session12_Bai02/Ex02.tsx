import React from "react";
export default function Ex02() {
  const add = (a: number, b: number): number => a + b;
  const subtract = (a: number, b: number): number => a - b;
  const multiply = (a: number, b: number): number => a * b;
  const divide = (a: number, b: number): number => (b !== 0 ? a / b : NaN);
  const x = 10;
  const y = 5;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Kết quả phép tính</h2>
      <p>
        {x} + {y} = {add(x, y)}
      </p>
      <p>
        {x} - {y} = {subtract(x, y)}
      </p>
      <p>
        {x} × {y} = {multiply(x, y)}
      </p>
      <p>
        {x} ÷ {y} = {divide(x, y)}
      </p>
    </div>
  );
}
