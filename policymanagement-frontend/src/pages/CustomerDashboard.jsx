import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getAllPolicies } from "../api/policyApi";
import { acquirePolicy, getMyPolicies } from "../api/acquisitionApi";
import PolicyCard from "../components/PolicyCard";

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
    <div>
      <h2>Customer Dashboard</h2>

      <h3>Available Policies</h3>

      {policies.map((p) => (
        <PolicyCard
          key={p.id}
          policy={p}
          isAdmin={false} 
          onAcquire={handleAcquire}
          showAcquireButton={true}
        />
      ))}

      <hr />

      <h3>My Policies</h3>

      {myPolicies.length === 0 && <p>No policies acquired yet.</p>}

      {myPolicies.map((p) => (
        <PolicyCard
          key={p.id}
          policy={p}
          isAdmin={false}
          showAcquireButton={false}
        />
      ))}
    </div>
  );
}

export default CustomerDashboard;
