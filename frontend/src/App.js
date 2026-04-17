import React, { useState } from "react";
import Institution from "./institution";
import Verification from "./Verification";
import "./index.css";

function App() {
  const [activeTab, setActiveTab] = useState("issue");

  return (
    <div className="App">
      <header>
        <div className="hero-badge">Academic Credentials</div>
        <h1>Academic Credentials DApp</h1>
        <p>Securely issue, verify, and manage blockchain-backed academic records.</p>
        <div className="hero-stats">
          <div>
            <strong>On-chain trust</strong>
            <span>Instant verification and audit-ready records.</span>
          </div>
          <div>
            <strong>Institution-ready</strong>
            <span>Easy issuance flow for universities and colleges.</span>
          </div>
        </div>
      </header>

      <div className="tabs">
        <button
          className={activeTab === "issue" ? "tab-button active" : "tab-button"}
          onClick={() => setActiveTab("issue")}
        >
          Issue Credential
        </button>
        <button
          className={activeTab === "verify" ? "tab-button active" : "tab-button"}
          onClick={() => setActiveTab("verify")}
        >
          Verify Credential
        </button>
      </div>

      <div className="tab-panels">
        <div key={activeTab} className="tab-panel">
          {activeTab === "issue" ? <Institution /> : <Verification />}
        </div>
      </div>
    </div>
  );
}

export default App;
