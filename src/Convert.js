import { useEffect, useState } from "react";

export default function Convert() {
  const [amount, setAmount] = useState(1);
  const [currencyFrom, setCurrencyFrom] = useState("USD");
  const [currencyTo, setCurrencyTo] = useState("EUR");
  const [output, setOutput] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(
    function () {
      if (currencyFrom === currencyTo) {
        setOutput(amount);
        return;
      }
      async function fetchExchange() {
        setIsLoading(true);
        const res = await fetch(
          `https://api.frankfurter.app/latest?amount=${amount}&from=${currencyFrom}&to=${currencyTo}`,
        );
        const data = await res.json();
        console.log(data);
        setOutput(data.rates[currencyTo]);
        setIsLoading(false);
        // const convertedAmount = (amount * data.rates[currencyTo]).toFixed(2);
        // setOutput(convertedAmount);
      }
      fetchExchange();
    },
    [currencyFrom, currencyTo, amount],
  );

  return (
    <div className="App">
      <input
        type="text"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        disabled={isLoading}
      />
      <select
        value={currencyFrom}
        onChange={(e) => setCurrencyFrom(e.target.value)}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <select
        value={currencyTo}
        onChange={(e) => setCurrencyTo(e.target.value)}
        disabled={isLoading}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <p>
        OUTPUT: {output} {currencyTo}
      </p>
    </div>
  );
}
