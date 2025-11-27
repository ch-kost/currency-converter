import React, { useState } from "react";

export default function CurrencyConverter() {
  const currencies = ["RUB", "USD", "EUR", "TRY", "PLN", "GBP"];

  const rates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    TRY: 34.5,
    PLN: 4.1,
    RUB: 80,
  };

  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("RUB");
  const [amount, setAmount] = useState(1);
  const [result, setResult] = useState(null);

  const convert = () => {
    const amountInUSD = amount / rates[from];
    const converted = amountInUSD * rates[to];
    setResult(converted.toFixed(2));
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Конвертер валют</h2>

        <div style={styles.field}>
          <label>Сумма:</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(+e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label>Из валюты:</label>
          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            style={styles.input}
          >
            {currencies.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div style={styles.field}>
          <label>В валюту:</label>
          <select
            value={to}
            onChange={(e) => setTo(e.target.value)}
            style={styles.input}
          >
            {currencies.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <button onClick={convert} style={styles.button}>
          Конвертировать
        </button>

        {result !== null && (
          <h3 style={styles.result}>
            Результат: {result} {to}
          </h3>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
  width: "100vw",               // ← полная ширина окна
  height: "100vh",              // ← полная высота окна
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#f0f2f5",
},

  card: {
    background: "#fff",
    width: "400px",
    padding: "30px",
    borderRadius: "14px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#333",
    fontSize: "28px",
  },
  field: {
    marginBottom: "18px",
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "16px",
    marginTop: "5px",
  },
  button: {
    width: "100%",
    padding: "14px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    marginTop: "10px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "0.2s",
  },
  result: {
    textAlign: "center",
    marginTop: "20px",
    color: "#111",
    fontSize: "20px",
  },
};
