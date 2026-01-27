import "../styles/PolicyDetailsModal.css";

function PolicyDetailsModal({ policy, onClose }) {
  if (!policy) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{policy.insuranceName}</h2>

        <div className="modal-row">
          <span>Policy Number</span>
          <span>{policy.policyNumber}</span>
        </div>

        <div className="modal-row">
          <span>Policy Type</span>
          <span>{policy.policyType}</span>
        </div>

        <div className="modal-row">
          <span>Price</span>
          <span>₹{policy.price}/Year</span>
        </div>

        <div className="modal-details">
          <h4>Description</h4>
          <p>{policy.details}</p>
        </div>

        <button className="btn-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default PolicyDetailsModal;
