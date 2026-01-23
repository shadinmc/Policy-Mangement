function PolicyCard({
  policy,
  onDelete,
  onEdit,
  onAcquire,
  isAdmin,
  showAcquireButton = false
}) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "12px", margin: "10px" }}>
      <p><b>Policy No:</b> {policy.policyNumber}</p>
      <p><b>Insurance:</b> {policy.insuranceName}</p>
      <p><b>Type:</b> {policy.policyType}</p>

      {isAdmin && (
        <>
          <button onClick={() => onEdit(policy)}>Edit</button>
          <button onClick={() => onDelete(policy.id)}>Delete</button>
        </>
      )}

      {!isAdmin && showAcquireButton && (
        <button onClick={() => onAcquire(policy.id)}>
          Acquire Policy
        </button>
      )}
    </div>
  );
}

export default PolicyCard;
