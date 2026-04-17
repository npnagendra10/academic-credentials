import React, { useState } from "react";
import { getContract } from "./contract";

function Institution() {
  const [student, setStudent] = useState("");
  const [studentName, setStudentName] = useState("");
  const [courseName, setCourseName] = useState("");
  const [institutionName, setInstitutionName] = useState("");
  const [message, setMessage] = useState("");
  const [issuedCredentialId, setIssuedCredentialId] = useState("");
  const [txHash, setTxHash] = useState("");
  const [copied, setCopied] = useState(false);
  const [txCopied, setTxCopied] = useState(false);

  const issue = async () => {
    setMessage("");
    setIssuedCredentialId("");
    setTxHash("");
    setCopied(false);

    try {
      const contract = await getContract();
      const tx = await contract.issueCredential(
        student,
        studentName,
        courseName,
        institutionName
      );
      const receipt = await tx.wait();
      console.log("Issue receipt:", receipt);
      console.log("Issue receipt events:", receipt.events);
      console.log("Issue receipt logs:", receipt.logs);
      let credentialId;

      if (receipt.events) {
        const issuedEvent = receipt.events.find((event) => event.event === "CredentialIssued");
        credentialId = issuedEvent?.args?.credentialId || issuedEvent?.args?.[0];
        console.log("Found event via receipt.events:", issuedEvent);
      }

      if (!credentialId && receipt.logs) {
        for (const log of receipt.logs) {
          try {
            const parsed = contract.interface.parseLog(log);
            console.log("Parsed log:", parsed);
            if (parsed.name === "CredentialIssued") {
              credentialId = parsed.args.credentialId || parsed.args[0];
              break;
            }
          } catch (parseError) {
            console.log("Failed to parse log", log, parseError);
            continue;
          }
        }
      }

      if (credentialId) {
        setIssuedCredentialId(credentialId);
      } else {
        setMessage("Credential issued successfully, but the credential ID could not be read from the event logs.");
      }

      setTxHash(tx.hash);
      if (credentialId) {
        setMessage("Credential issued successfully.");
      }
    } catch (error) {
      setMessage(error.data?.message || error.message || "Failed to issue credential.");
    }
  };

  const copyCredentialId = async () => {
    if (issuedCredentialId) {
      await navigator.clipboard.writeText(issuedCredentialId);
      setCopied(true);
    }
  };

  const copyTxHash = async () => {
    if (txHash) {
      await navigator.clipboard.writeText(txHash);
      setTxCopied(true);
    }
  };

  return (
    <div className="institution-form">
      <h2>Issue Credential</h2>
      <p className="section-subtitle">Create a verifiable academic credential on-chain.</p>
      <input
        placeholder="Student Address"
        value={student}
        onChange={(e) => setStudent(e.target.value)}
      />
      <input
        placeholder="Student Name"
        value={studentName}
        onChange={(e) => setStudentName(e.target.value)}
      />
      <input
        placeholder="Course Name"
        value={courseName}
        onChange={(e) => setCourseName(e.target.value)}
      />
      <input
        placeholder="Institution Name"
        value={institutionName}
        onChange={(e) => setInstitutionName(e.target.value)}
      />
      <button className="primary-button" onClick={issue}>Issue Credential</button>

      {message && <div className="message-box success">{message}</div>}

      {issuedCredentialId && (
        <div className="credential-card">
          <h3>Issued Credential</h3>
          <p className="credential-id">{issuedCredentialId}</p>
          {txHash && (
            <>
              <p className="credential-meta">Transaction Hash: {txHash}</p>
              <button className="secondary-button" onClick={copyTxHash}>
                {txCopied ? "Tx Copied!" : "Copy Transaction Hash"}
              </button>
            </>
          )}
          <button className="secondary-button" onClick={copyCredentialId}>
            {copied ? "Copied!" : "Copy Credential ID"}
          </button>
        </div>
      )}
    </div>
  );
}

export default Institution;
