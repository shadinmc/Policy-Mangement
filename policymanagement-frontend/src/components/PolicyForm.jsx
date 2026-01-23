import { useEffect, useState } from "react";
import "../styles/PolicyForm.css";

function PolicyForm({ onSubmit, selectedPolicy }) {
  const [policyNumber, setPolicyNumber] = useState("");
  const [insuranceName, setInsuranceName] = useState("");
  const [policyType, setPolicyType] = useState("");

  useEffect(() => {
    if (selectedPolicy) {
      setPolicyNumber(selectedPolicy.policyNumber);
      setInsuranceName(selectedPolicy.insuranceName);
      setPolicyType(selectedPolicy.policyType);
    }
  }, [selectedPolicy]);

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      policyNumber,
      insuranceName,
      policyType
    });

    setPolicyNumber("");
    setInsuranceName("");
    setPolicyType("");
  };

  return (
    <form className="policy-form" onSubmit={handleSubmit}>
      <h3>
        {selectedPolicy ? "Edit Policy" : "Add Policy"}
      </h3>

      <input
        placeholder="Policy Number"
        value={policyNumber}
        onChange={(e) => setPolicyNumber(e.target.value)}
        required
      />

      <input
        placeholder="Insurance Company"
        value={insuranceName}
        onChange={(e) => setInsuranceName(e.target.value)}
        required
      />

      <input
        placeholder="Policy Type"
        value={policyType}
        onChange={(e) => setPolicyType(e.target.value)}
        required
      />

      <button type="submit">
        {selectedPolicy ? "Update Policy" : "Add Policy"}
      </button>
    </form>
  );
}

export default PolicyForm;
