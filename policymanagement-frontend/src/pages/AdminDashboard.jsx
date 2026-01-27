import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import { useRef } from "react";

import {
  getAllPolicies,
  createPolicy,
  deletePolicy,
  updatePolicy,
} from "../api/policyApi";

import PolicyForm from "../components/PolicyForm";
import PolicyCard from "../components/PolicyCard";
import { AuthContext } from "../context/AuthContext";

import "../styles/AdminDashboard.css";

function AdminDashboard() {
  const [policies, setPolicies] = useState([]);
  const [selectedPolicy, setSelectedPolicy] = useState(null);

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const formRef = useRef(null);

  useEffect(() => {
    fetchPolicies();
  }, []);

  const fetchPolicies = async () => {
    const res = await getAllPolicies();
    setPolicies(res.data);
  };

  const handleSubmit = async (policy) => {
    if (selectedPolicy) {
      await updatePolicy(selectedPolicy.id, user.userId, policy);
    } else {
      await createPolicy(user.userId, policy);
    }

    setSelectedPolicy(null);
    fetchPolicies();
  };

  const handleEdit = (policy) => {
    setSelectedPolicy(policy);

    setTimeout(() => {
      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const handleDelete = async (id) => {
    await deletePolicy(id, user.userId);
    fetchPolicies();
  };

  return (
    <>
      <Navbar />
      <div className="admin-container">
        <h2 className="page-title">Admin Dashboard</h2>

        <div ref={formRef}>
          <PolicyForm onSubmit={handleSubmit} selectedPolicy={selectedPolicy} />
        </div>

        <div className="policy-grid">
          {policies.map((p) => (
            <PolicyCard
              key={p.id}
              policy={p}
              isAdmin
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>


        <h3 className="section-title">Customer Policy Management</h3>

        <div className="admin-link-box">
          <p>View customers who have acquired insurance policies.</p>

          <button
            className="btn-view"
            onClick={() => navigate("/admin/customers")}
          >
            View Acquired Customers
          </button>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
