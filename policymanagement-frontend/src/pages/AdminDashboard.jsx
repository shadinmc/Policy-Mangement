import { useEffect, useState, useContext } from "react";
import {
  getAllPolicies,
  createPolicy,
  deletePolicy,
  updatePolicy
} from "../api/policyApi";

import PolicyForm from "../components/PolicyForm";
import PolicyCard from "../components/PolicyCard";
import { AuthContext } from "../context/AuthContext";

/* ✅ NEW IMPORTS */
import {
  getAllCustomers,
  getCustomerPolicies
} from "../api/adminApi";

function AdminDashboard() {
  const [policies, setPolicies] = useState([]);
  const [selectedPolicy, setSelectedPolicy] = useState(null);

  /* ✅ NEW STATES */
  const [customers, setCustomers] = useState([]);
  const [customerPolicies, setCustomerPolicies] = useState({});

  const { user } = useContext(AuthContext);

  const fetchPolicies = async () => {
    const res = await getAllPolicies();
    setPolicies(res.data);
  };

  /* ✅ NEW FUNCTION */
  const fetchCustomers = async () => {
    const res = await getAllCustomers();
    setCustomers(res.data);
  };

  useEffect(() => {
    fetchPolicies();
    fetchCustomers(); // ✅ added
  }, []);

  const handleSubmit = async (policy) => {
    try {
      if (selectedPolicy) {
        await updatePolicy(
          selectedPolicy.id,
          user.userId,
          policy
        );
      } else {
        await createPolicy(user.userId, policy);
      }

      setSelectedPolicy(null);
      fetchPolicies();
    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  const handleDelete = async (id) => {
    await deletePolicy(id, user.userId);
    fetchPolicies();
  };

  const getPolicyCount = (customerId) => {
  return customerPolicies[customerId]?.length || 0;
};


  return (
    <div>
      <h2>Admin Dashboard</h2>

      <PolicyForm
        onSubmit={handleSubmit}
        selectedPolicy={selectedPolicy}
      />

      <hr />

      {/* 🔹 EXISTING POLICY CRUD — UNTOUCHED */}
      {policies.map((p) => (
        <PolicyCard
          key={p.id}
          policy={p}
          isAdmin={true}
          onDelete={handleDelete}
          onEdit={setSelectedPolicy}
        />
      ))}

      {/* =============================== */}
      {/* ✅ NEW SECTION — CUSTOMER MAPPING */}
      {/* =============================== */}

      <hr />
      <h3>Customer → Policy Mapping</h3>

      {customers.map((c) => (
        <div
          key={c.id}
          style={{
            border: "1px solid #aaa",
            padding: "10px",
            margin: "10px"
          }}
        >
          <strong>User:</strong> {c.username}

<span
  style={{
    marginLeft: "10px",
    background: "#e0f2fe",
    color: "#0369a1",
    padding: "2px 8px",
    borderRadius: "12px",
    fontSize: "12px"
  }}
>
  {getPolicyCount(c.id)} policies
</span>


          <br />

          <button
            onClick={async () => {
              const res = await getCustomerPolicies(c.id);
              setCustomerPolicies({
                ...customerPolicies,
                [c.id]: res.data
              });
            }}
          >
            View Policies
          </button>

          {customerPolicies[c.id]?.map((p) => (
            <p key={p.id}>
              • {p.policyNumber} — {p.insuranceName}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;
