import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getAllPolicies } from "../api/policyApi";
import {
  acquirePolicy,
  getMyPolicies
} from "../api/acquisitionApi";
import PolicyCard from "../components/PolicyCard";
import Navbar from "../components/NavBar";

import "../styles/CustomerDashboard.css";

function CustomerDashboard() {
  const { user } = useContext(AuthContext);

  const [policies, setPolicies] = useState([]);
  const [myPolicies, setMyPolicies] = useState([]);

  const loadData = async () => {
    const all = await getAllPolicies();
    setPolicies(all.data);

    const mine = await getMyPolicies(user.userId);
    setMyPolicies(mine.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAcquire = async (policyId) => {
    try {
      await acquirePolicy(user.userId, policyId);
      alert("Policy acquired successfully");
      loadData();
    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  return (
    <>
    <Navbar/>
    <div className="customer-container">
      <h2 className="page-title">
        Customer Dashboard
      </h2>

      {/* =================== */}
      {/* AVAILABLE POLICIES */}
      {/* =================== */}

      <h3 className="section-title">
        Available Policies
      </h3>

      <div className="policy-grid">
        {policies.map((p) => (
          <PolicyCard
            key={p.id}
            policy={p}
            isAdmin={false}
            onAcquire={handleAcquire}
            showAcquireButton
          />
        ))}
      </div>

      <hr className="divider" />

      {/* =================== */}
      {/* MY POLICIES */}
      {/* =================== */}

      <h3 className="section-title">
        My Policies
      </h3>

      {myPolicies.length === 0 && (
        <p className="empty-text">
          No policies acquired yet.
        </p>
      )}

      <div className="policy-grid">
        {myPolicies.map((p) => (
          <PolicyCard
            key={p.id}
            policy={p}
            isAdmin={false}
            showAcquireButton={false}
          />
        ))}
      </div>
    </div>
    </>
  );
}

export default CustomerDashboard;
