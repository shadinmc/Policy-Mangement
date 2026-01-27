import { useEffect, useState } from "react";
import "../styles/PolicyForm.css";

function PolicyForm({ onSubmit, selectedPolicy }) {
  const [policyNumber, setPolicyNumber] = useState("");
  const [insuranceName, setInsuranceName] = useState("");
  const [policyType, setPolicyType] = useState("");
  const [price, setPrice] = useState("");
  const [details, setDetails] = useState("");

  useEffect(() => {
    if (selectedPolicy) {
      setPolicyNumber(selectedPolicy.policyNumber);
      setInsuranceName(selectedPolicy.insuranceName);
      setPolicyType(selectedPolicy.policyType);
      setPrice(selectedPolicy.price);
      setDetails(selectedPolicy.details);
    }
  }, [selectedPolicy]);

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      policyNumber,
      insuranceName,
      policyType,
      price,
      details
    });

    setPolicyNumber("");
    setInsuranceName("");
    setPolicyType("");
    setPrice("");
    setDetails("");
  };

  return (
    <form className="policy-form" onSubmit={handleSubmit}>
      <h3>{selectedPolicy ? "Edit Policy" : "Add Policy"}</h3>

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

      <input
        type="number"
        placeholder="Price Details"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />

      <textarea
        style={{ width: "103%" }}
        placeholder="Policy Details"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        rows="4"
        required
      />

      <button type="submit">
        {selectedPolicy ? "Update Policy" : "Add Policy"}
      </button>
    </form>
  );
}

export default PolicyForm;
