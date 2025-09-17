import React, { useState } from 'react';

function Calculator() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(null);

  const handleCalculation = (operation) => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      setResult("Please enter valid numbers.");
      return;
    }

    let output;

    switch (operation) {
      case 'add':
        output = n1 + n2;
        break;
      case 'subtract':
        output = n1 - n2;
        break;
      case 'multiply':
        output = n1 * n2;
        break;
      case 'divide':
        output = n2 !== 0 ? n1 / n2 : "Cannot divide by zero";
        break;
      default:
        output = '';
    }

    setResult(output);
  };

  return (
    <div style={styles.container}>
      <h2>React Calculator</h2>
      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        style={styles.input}
      />
      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        style={styles.input}
      />
      <div style={styles.buttonContainer}>
        <button onClick={() => handleCalculation('add')} style={styles.button}>+</button>
        <button onClick={() => handleCalculation('subtract')} style={styles.button}>-</button>
        <button onClick={() => handleCalculation('multiply')} style={styles.button}>*</button>
        <button onClick={() => handleCalculation('divide')} style={styles.button}>/</button>
      </div>
      <div style={styles.result}>
        <strong>Result:</strong> {result !== null ? result : '---'}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    padding: '30px',
    fontFamily: 'Arial',
  },
  input: {
    padding: '10px',
    margin: '10px',
    fontSize: '16px',
    width: '200px'
  },
  buttonContainer: {
    margin: '20px',
  },
  button: {
    padding: '10px 20px',
    margin: '5px',
    fontSize: '18px',
    cursor: 'pointer'
  },
  result: {
    fontSize: '20px',
    marginTop: '20px'
  }
};

export default Calculator;