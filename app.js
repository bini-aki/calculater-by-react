function Calculator() {
  const [input, setInput] = React.useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const clearDisplay = () => {
    setInput("");
  };

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calculator">
      <div className="display">
        {input || "0"}
      </div>

      <div className="buttons">
        <button className="clear" onClick={clearDisplay}>C</button>
        <button className="operator" onClick={() => handleClick("/")}>/</button>
        <button className="operator" onClick={() => handleClick("*")}>*</button>
        <button className="operator" onClick={() => handleClick("-")}>-</button>

        <button className="number" onClick={() => handleClick("7")}>7</button>
        <button className="number" onClick={() => handleClick("8")}>8</button>
        <button className="number" onClick={() => handleClick("9")}>9</button>
        <button className="operator" onClick={() => handleClick("+")}>+</button>

        <button className="number" onClick={() => handleClick("4")}>4</button>
        <button className="number" onClick={() => handleClick("5")}>5</button>
        <button className="number" onClick={() => handleClick("6")}>6</button>

        <button className="number" onClick={() => handleClick("1")}>1</button>
        <button className="number" onClick={() => handleClick("2")}>2</button>
        <button className="number" onClick={() => handleClick("3")}>3</button>

        <button className="number" onClick={() => handleClick("0")}>0</button>
        <button className="number" onClick={() => handleClick(".")}>.</button>

        <button className="equal" onClick={calculate}>=</button>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Calculator />);