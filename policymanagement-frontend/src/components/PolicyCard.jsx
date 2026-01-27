import { useState } from "react";
import PolicyDetailsModal from "./PolicyDetailsModal";
import "../styles/PolicyCard.css";

function PolicyCard({
  policy,
  onDelete,
  onEdit,
  onAcquire,
  isAdmin,
  showAcquireButton = false
}) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <>
      <div className="policy-card">
        <div className="policy-header">
          <h4>{policy.insuranceName}</h4>
          <span className="price">₹{policy.price}</span>
        </div>

        <p><b>Policy No:</b> {policy.policyNumber}</p>
        <p><b>Type:</b> {policy.policyType}</p>

        <div className="card-actions">
          {!isAdmin && (
            <button
              className="btn-details"
              onClick={() => setShowDetails(true)}
            >
              View Details
            </button>
          )}

          {!isAdmin && showAcquireButton && (
            <button
              className="btn-acquire"
              onClick={() => onAcquire(policy.id)}
            >
              Acquire
            </button>
          )}

          {isAdmin && (
            <>
              <button
                className="btn-edit"
                onClick={() => onEdit(policy)}
              >
                Edit
              </button>

              <button
                className="btn-delete"
                onClick={() => onDelete(policy.id)}
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      {showDetails && (
        <PolicyDetailsModal
          policy={policy}
          onClose={() => setShowDetails(false)}
        />
      )}
    </>
  );
}

export default PolicyCard;
