"use client";
import { useState } from "react";
import { MOCK_RATES } from "@/data/rates";

const TokenIcon = ({ token }: { token: string }) => {
  const icons = {
    ETH: "💎",
    USDC: "💵",
    BTC: "₿",
  };

  return (
    <span className="text-lg mr-2">
      {icons[token as keyof typeof icons] || "🪙"}
    </span>
  );
};

export default function SwapForm() {
  const [amount, setAmount] = useState("");
  const [tokenFrom, setTokenFrom] = useState("ETH");
  const [tokenTo, setTokenTo] = useState("USDC");
  const [loading, setLoading] = useState(false);
  const [rateInfo, setRateInfo] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const tokens = ["ETH", "USDC", "BTC"];

  const getRate = (from: string, to: string): Promise<number> =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        const key = `${from}_${to}`;
        const rates = MOCK_RATES as { [key: string]: number };
        if (rates[key]) resolve(rates[key]);
        else reject(new Error("No rate available"));
      }, 700);
    });

  const handleSwap = async () => {
    setError("");
    setResult("");
    setRateInfo("");
    if (!amount || Number(amount) <= 0) {
      setError("Please enter an amount greater than 0");
      return;
    }
    if (tokenFrom === tokenTo) {
      setError("Please choose two different tokens");
      return;
    }

    setLoading(true);
    try {
      const rate = await getRate(tokenFrom, tokenTo);
      const feeRate = 0.003;
      const gross = Number(amount) * rate;
      const fee = gross * feeRate;
      const net = gross - fee;
      setRateInfo(
        `Rate: 1 ${tokenFrom} = ${rate.toFixed(4)} ${tokenTo} (Fee ${(
          feeRate * 100
        ).toFixed(2)}%)`
      );
      setResult(
        `You get: ${net.toFixed(6)} ${tokenTo} (fee ${fee.toFixed(
          6
        )} ${tokenTo})`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleReverse = () => {
    setTokenFrom(tokenTo);
    setTokenTo(tokenFrom);
    setResult("");
    setRateInfo("");
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-md space-y-4">
      <h1 className="text-2xl font-semibold text-center">Fancy Swap Form</h1>
      <div className="space-y-3">
        <div>
          <label className="text-sm text-gray-500">From</label>
          <div className="flex gap-2 items-center">
            <input
              type="number"
              className="w-full border rounded-lg px-3 py-2"
              placeholder="0.0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <div className="flex items-center border rounded-lg px-2 py-2">
              <TokenIcon token={tokenFrom} />
              <select
                value={tokenFrom}
                onChange={(e) => setTokenFrom(e.target.value)}
                className="border-none outline-none bg-transparent"
              >
                {tokens.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleReverse}
            className="p-2 border rounded-lg hover:bg-gray-100"
          >
            ↕
          </button>
        </div>

        <div>
          <label className="text-sm text-gray-500">To</label>
          <div className="flex gap-2 items-center">
            <input
              type="text"
              className="w-full border rounded-lg px-3 py-2 bg-gray-50"
              value={result ? result.split(" ")[2] : ""}
              placeholder="—"
              readOnly
            />
            <div className="flex items-center border rounded-lg px-2 py-2">
              <TokenIcon token={tokenTo} />
              <select
                value={tokenTo}
                onChange={(e) => setTokenTo(e.target.value)}
                className="border-none outline-none bg-transparent"
              >
                {tokens.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      {rateInfo && <p className="text-gray-600 text-sm">{rateInfo}</p>}

      <div className="flex justify-center items-center gap-3 mt-4">
        <button
          onClick={handleSwap}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
          disabled={loading}
        >
          {loading ? "Loading..." : "Swap"}
        </button>
      </div>

      {result && (
        <div className="mt-4 p-3 bg-gray-100 rounded-lg text-center font-medium">
          <div className="flex items-center justify-center gap-2">
            <TokenIcon token={tokenTo} />
            {result}
          </div>
        </div>
      )}
    </div>
  );
}
