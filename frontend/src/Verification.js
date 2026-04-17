import React, { useState } from "react";
import { getContract } from "./contract";

function Verification() {
  const [credentialId, setCredentialId] = useState("");
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");

  const verify = async () => {
    setResult(null);
    setMessage("");

    if (!credentialId) {
      setMessage("Please enter a credential ID.");
      return;
    }

    try {
      const contract = await getContract();
      const valid = await contract.verifyCredential(credentialId);
      const credential = await contract.getCredential(credentialId);
      const rawIssueDate = credential[4];
      const issueTimestamp =
        typeof rawIssueDate === "bigint"
          ? Number(rawIssueDate)
          : rawIssueDate.toNumber
          ? rawIssueDate.toNumber()
          : Number(rawIssueDate);

      setResult({
        valid,
        student: credential[0],
        studentName: credential[1],
        courseName: credential[2],
        institutionName: credential[3],
        issueDate: new Date(issueTimestamp * 1000).toLocaleString()
      });
    } catch (error) {
      setMessage(error.message || "Unable to verify credential.");
    }
  };

  return (
    <div className="verification-form">
      <h2>Verify Credential</h2>
      <input
        placeholder="Credential ID"
        value={credentialId}
        onChange={(e) => setCredentialId(e.target.value)}
      />
      <button onClick={verify}>Verify</button>

      {message && <p>{message}</p>}

      {result && (
        <div className="verification-result">
          <p>
            Status: <strong>{result.valid ? "Valid" : "Invalid or revoked"}</strong>
          </p>
          <p>
            Student: <strong>{result.studentName}</strong> ({result.student})
          </p>
          <p>
            Course: <strong>{result.courseName}</strong>
          </p>
          <p>
            Institution: <strong>{result.institutionName}</strong>
          </p>
          <p>
            Issued: <strong>{result.issueDate}</strong>
          </p>
        </div>
      )}
    </div>
  );
}

export default Verification;
