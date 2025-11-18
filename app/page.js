"use client";

import { useMemo, useState } from "react";

const formatUsd = (value) => `$${value.toFixed(2)}`;

export default function HomePage() {
  const [wallet, setWallet] = useState("");
  const [token, setToken] = useState("");
  const [amount, setAmount] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState({ text: "", tone: "error" });

  const amountNumber = Number.parseFloat(amount) || 0;
  const priceNumber = Number.parseFloat(price) || 0;

  const estimatedUsd = useMemo(() => amountNumber * priceNumber, [
    amountNumber,
    priceNumber,
  ]);

  const previewText =
    !amountNumber || !priceNumber || estimatedUsd <= 0
      ? "Enter amount and price to see estimated sacrifice value."
      : `Estimated sacrifice value (demo only): ${formatUsd(estimatedUsd)} USD.`;

  const showMinimumError =
    amountNumber && priceNumber && estimatedUsd > 0 && estimatedUsd < 20;

  const handleConfirm = () => {
    if (!wallet || !token || !amountNumber || !priceNumber) {
      setMessage({
        text:
          "Please select a wallet, token, amount, and estimated price before continuing (demo only).",
        tone: "error",
      });
      return;
    }

    if (estimatedUsd < 20) {
      setMessage({
        text: "Demo validation: sacrifice must be at least $20 USD.",
        tone: "error",
      });
      return;
    }

    setMessage({
      text: `Demo only: in the live system, this would open your wallet and send about ${formatUsd(
        estimatedUsd
      )} worth of ${token} to the official CES sacrifice address after on-chain confirmation.`,
      tone: "success",
    });
  };

  return (
    <>
      <div className="top-bar">
        VOLUNTARY SACRIFICE • NO EXPECTATION OF PROFIT • NO GUARANTEES
      </div>

      <div className="wrap">
        <div className="card">
          <h1>
            CES <span>Sacrifice Portal</span>
          </h1>
          <p className="sub">
            This simple interface shows how the CES sacrifice system will look and feel.
            Support an experimental cross-chain liquidity setup using pHEX on PulseChain
            to explore how value may route between PulseChain and Solana for EMPT, EMPR,
            and CES tokens.
          </p>

          <div className="badge-row">
            <div className="badge">Voluntary Only</div>
            <div className="badge">Min. $20 Value</div>
            <div className="badge">No Guarantees</div>
            <div className="badge">Non-Refundable</div>
          </div>

          <div className="mini-title">1. Choose Network (Preview Only)</div>
          <label htmlFor="wallet">Connected Wallet</label>
          <select
            id="wallet"
            value={wallet}
            onChange={(event) => setWallet(event.target.value)}
          >
            <option value="">Select wallet (demo)</option>
            <option>Solana • Phantom</option>
            <option>PulseChain • MetaMask</option>
            <option>EVM • WalletConnect</option>
          </select>
          <div className="help">
            In the live version, this will show your actual connected wallet provider.
          </div>

          <div className="mini-title">2. Select Token & Amount</div>
          <div className="row">
            <div>
              <label htmlFor="token">Token</label>
              <select
                id="token"
                value={token}
                onChange={(event) => setToken(event.target.value)}
              >
                <option value="">Choose token (demo)</option>
                <option value="EMPR">EMPR</option>
                <option value="EMPT">EMPT</option>
                <option value="CES">CES</option>
                <option value="PHEX">pHEX</option>
                <option value="OTHER">Other token</option>
              </select>
            </div>
            <div>
              <label htmlFor="amount">Amount</label>
              <input
                id="amount"
                type="number"
                step="0.000001"
                placeholder="0.00"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
              />
            </div>
          </div>

          <div className="row" style={{ marginTop: 10 }}>
            <div>
              <label htmlFor="price">Estimated Token Price (USD)</label>
              <input
                id="price"
                type="number"
                step="0.000001"
                placeholder="0.0025"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
              />
              <div className="help">
                In the real system, this will be auto-filled from live price feeds (e.g. CoinGecko).
              </div>
            </div>
            <div>
              <label htmlFor="usdVal">Estimated USD Value</label>
              <input id="usdVal" type="text" readOnly value={formatUsd(estimatedUsd || 0)} />
              <div className="help">
                Must be at least <strong>$20.00</strong> to qualify as a sacrifice.
              </div>
            </div>
          </div>

          <div id="usdPreview" className="usd-preview">
            {previewText}
          </div>

          {showMinimumError && (
            <div id="errorBox" className="error">
              Minimum sacrifice is $20.00 USD. Increase your amount or wait for a higher token price.
            </div>
          )}

          {message.text && (
            <div
              id="messageBox"
              className={`error ${message.tone === "success" ? "success" : ""}`}
            >
              {message.text}
            </div>
          )}

          <button className="btn" onClick={handleConfirm}>
            Confirm Sacrifice (Demo Only)
          </button>
          <div className="note">
            This button is only a visual demo. In production, it will trigger your wallet,
            ask you to confirm on-chain, and send your tokens to the official CES sacrifice address.
          </div>

          <hr className="divider" />

          <div className="disc-title">Important Legal Notice</div>
          <div className="disc-text">
            This is a voluntary sacrifice toward blockchain experimentation. You are not buying
            anything. You are not investing. You should have zero expectation of profit, value,
            benefit, or return from this sacrifice.
            <br />
            <br />
            Any future digital acknowledgments from CES (including but not limited to tokens,
            NFTs, access rights, or credits) are optional, may never occur, and are not guaranteed.
            They are not offered as a reward or return on this sacrifice and are not correlated
            to the amount sacrificed.
            <br />
            <br />
            All sacrificed tokens become the property of CES Labs and may be used for research,
            including potential conversion into pHEX, liquidity testing, bridging between chains,
            staking, burning, or other experimental activities. This page and any related content
            do not constitute financial, legal, or investment advice and are not an offer or
            solicitation of any security or regulated product.
          </div>
        </div>

        <div className="small-footer">
          CES Labs • Experimental Cross-Chain Liquidity Research • Demo Interface Only
        </div>
      </div>

      <style jsx global>{`
        :root {
          --bg: #050510;
          --card: #111322;
          --card-soft: #15172a;
          --accent: #f5b623;
          --accent2: #ff4b6a;
          --text: #f7f7ff;
          --muted: #9da3c0;
          --danger: #ff4b6a;
          --radius: 14px;
        }

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          background: radial-gradient(circle at top, #161633, #050510 45%, #000000);
          color: var(--text);
        }

        .top-bar {
          width: 100%;
          padding: 10px 16px;
          background: linear-gradient(90deg, #ff4b6a, #f5b623, #4ea8ff);
          font-size: 13px;
          text-align: center;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #050510;
        }

        .wrap {
          max-width: 720px;
          margin: 24px auto 40px;
          padding: 0 16px;
        }

        .card {
          background: var(--card);
          border-radius: 18px;
          padding: 18px 18px 20px;
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        h1 {
          margin: 0 0 8px;
          font-size: 24px;
        }

        h1 span {
          background: linear-gradient(90deg, #f5b623, #ff4b6a);
          -webkit-background-clip: text;
          color: transparent;
        }

        .sub {
          font-size: 14px;
          color: var(--muted);
          line-height: 1.6;
          margin-bottom: 14px;
        }

        .badge-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 10px 0 16px;
        }

        .badge {
          border-radius: 999px;
          padding: 4px 10px;
          font-size: 11px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: #06071a;
          color: var(--muted);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .mini-title {
          font-size: 13px;
          font-weight: 600;
          margin: 14px 0 8px;
        }

        label {
          display: block;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--muted);
          margin-bottom: 4px;
        }

        select,
        input {
          width: 100%;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          padding: 8px 11px;
          font-size: 13px;
          background: #06071a;
          color: var(--text);
          outline: none;
        }

        input::placeholder {
          color: #6f7594;
        }

        .row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }

        @media (max-width: 640px) {
          .row {
            grid-template-columns: 1fr;
          }
        }

        .help {
          font-size: 11px;
          color: var(--muted);
          margin-top: 6px;
        }

        .usd-preview {
          font-size: 12px;
          margin-top: 8px;
        }

        .error {
          margin-top: 6px;
          font-size: 12px;
          color: var(--danger);
        }

        .success {
          color: #41ffb2;
        }

        .btn {
          display: inline-block;
          margin-top: 14px;
          padding: 9px 18px;
          border-radius: 999px;
          border: none;
          background: linear-gradient(135deg, #f5b623, #ff4b6a);
          color: #050510;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 10px 25px rgba(255, 75, 106, 0.45);
        }

        .btn:active {
          transform: translateY(1px);
          box-shadow: 0 5px 14px rgba(0, 0, 0, 0.45);
        }

        .note {
          font-size: 11px;
          color: var(--muted);
          margin-top: 6px;
          line-height: 1.5;
        }

        .divider {
          border: none;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          margin: 18px 0 14px;
        }

        .disc-title {
          font-size: 13px;
          font-weight: 600;
          color: #ffb657;
          margin-bottom: 6px;
        }

        .disc-text {
          font-size: 11px;
          color: var(--muted);
          line-height: 1.7;
        }

        .small-footer {
          margin-top: 16px;
          font-size: 11px;
          color: var(--muted);
          text-align: center;
        }
      `}</style>
    </>
  );
}
