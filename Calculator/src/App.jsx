import { useState } from "react";

function App() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  // Number input
  const handleNumber = (number) => {
    if (display === "Error" || waitingForOperand) {
      setDisplay(number);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === "0" ? number : display + number);
    }
  };

  // Decimal input
  const handleDecimal = () => {
    if (display === "Error" || waitingForOperand) {
      setDisplay("0.");
      setWaitingForOperand(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  // Calculation
  const calculate = (a, b, op) => {
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "×":
        return a * b;
      case "÷":
        return b === 0 ? "Error" : a / b;
      default:
        return b;
    }
  };

  // Format result
  const formatResult = (result) => {
    if (result === "Error" || !Number.isFinite(result)) {
      return "Error";
    }

    return String(Number(result.toPrecision(12)));
  };

  // Operators
  const handleOperator = (nextOperator) => {
    if (display === "Error") return;

    const inputValue = parseFloat(display);

    if (operator && !waitingForOperand) {
      const result = calculate(
        previousValue,
        inputValue,
        operator
      );

      const formatted = formatResult(result);

      setDisplay(formatted);
      setPreviousValue(
        formatted === "Error" ? null : Number(formatted)
      );
    } else if (previousValue === null) {
      setPreviousValue(inputValue);
    }

    setOperator(nextOperator);
    setWaitingForOperand(true);
  };

  // Equals
  const handleEquals = () => {
    if (!operator || previousValue === null || display === "Error") {
      return;
    }

    const result = calculate(
      previousValue,
      parseFloat(display),
      operator
    );

    setDisplay(formatResult(result));
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(true);
  };

  // Clear
  const handleClear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  // Delete
  const handleDelete = () => {
    if (display === "Error" || waitingForOperand) {
      setDisplay("0");
      setWaitingForOperand(false);
      return;
    }

    setDisplay(
      display.length > 1 ? display.slice(0, -1) : "0"
    );
  };

  // Percentage
  const handlePercentage = () => {
    if (display !== "Error") {
      setDisplay(formatResult(parseFloat(display) / 100));
    }
  };

  // Positive / Negative
  const handleSign = () => {
    if (display !== "Error" && display !== "0") {
      setDisplay(String(parseFloat(display) * -1));
    }
  };

  const buttons = [
    { label: "AC", action: handleClear, type: "utility" },
    { label: "DEL", action: handleDelete, type: "utility" },
    { label: "%", action: handlePercentage, type: "utility" },
    { label: "÷", action: () => handleOperator("÷"), type: "operator" },

    { label: "7", action: () => handleNumber("7"), type: "number" },
    { label: "8", action: () => handleNumber("8"), type: "number" },
    { label: "9", action: () => handleNumber("9"), type: "number" },
    { label: "×", action: () => handleOperator("×"), type: "operator" },

    { label: "4", action: () => handleNumber("4"), type: "number" },
    { label: "5", action: () => handleNumber("5"), type: "number" },
    { label: "6", action: () => handleNumber("6"), type: "number" },
    { label: "-", action: () => handleOperator("-"), type: "operator" },

    { label: "1", action: () => handleNumber("1"), type: "number" },
    { label: "2", action: () => handleNumber("2"), type: "number" },
    { label: "3", action: () => handleNumber("3"), type: "number" },
    { label: "+", action: () => handleOperator("+"), type: "operator" },

    { label: "+/-", action: handleSign, type: "utility" },
    { label: "0", action: () => handleNumber("0"), type: "number" },
    { label: ".", action: handleDecimal, type: "number" },
    { label: "=", action: handleEquals, type: "equals" },
  ];

  const getButtonStyle = (type) => {
    switch (type) {
      case "utility":
        return "bg-slate-700 text-indigo-300 hover:bg-slate-600";

      case "operator":
        return "bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500 hover:text-white";

      case "equals":
        return "bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 hover:from-indigo-400 hover:to-purple-500";

      default:
        return "bg-slate-800 text-white hover:bg-slate-700";
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 px-4 py-8">

      <div className="w-full max-w-[380px] rounded-[30px] border border-white/10 bg-slate-900/90 p-6 shadow-2xl">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Calculator
            </h1>

            <p className="mt-1 text-xs tracking-[3px] text-slate-400">
              SMART CALCULATOR
            </p>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 text-2xl text-indigo-400">
            ✦
          </div>
        </div>

        {/* Display */}
        <div className="mb-6 flex min-h-[145px] flex-col items-end justify-end overflow-hidden rounded-2xl border border-white/5 bg-slate-950 p-5">

          <p className="mb-3 text-sm text-slate-500">
            {previousValue !== null
              ? `${previousValue} ${operator || ""}`
              : "Ready to calculate"}
          </p>

          <div
            className={`w-full overflow-x-auto whitespace-nowrap text-right font-semibold text-white ${
              display.length > 12 ? "text-3xl" : "text-5xl"
            }`}
          >
            {display}
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-3">
          {buttons.map((button, index) => (
            <button
              key={index}
              type="button"
              onClick={button.action}
              className={`flex h-[68px] items-center justify-center rounded-2xl text-xl font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${getButtonStyle(button.type)}`}
            >
              {button.label}
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-7 text-center">
          <p className="text-xs tracking-widest text-slate-500">
            POWERED BY REACT & TAILWIND CSS
          </p>
        </div>

      </div>
    </main>
  );
}

export default App;