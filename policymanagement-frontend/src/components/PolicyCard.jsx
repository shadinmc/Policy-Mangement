import "../styles/PolicyCard.css";

function PolicyCard({
  policy,
  onDelete,
  onEdit,
  onAcquire,
  isAdmin,
  showAcquireButton = false
}) {
  return (
    <div className="policy-card">
      <p><b>Policy No:</b> {policy.policyNumber}</p>
      <p><b>Insurance:</b> {policy.insuranceName}</p>
      <p><b>Type:</b> {policy.policyType}</p>

      <div className="card-actions">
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

        {!isAdmin && showAcquireButton && (
          <button
            className="btn-acquire"
            onClick={() => onAcquire(policy.id)}
          >
            Acquire Policy
          </button>
        )}
      </div>
    </div>
  );
}

export default PolicyCard;
