import { useEffect, useState } from "react";
import {
  getAllCustomers,
  getCustomerPolicies
} from "../api/adminApi";

import PolicyCard from "../components/PolicyCard";
import "../styles/AdminCustomerPolicies.css";

function AdminCustomerPolicies() {
  const [customers, setCustomers] = useState([]);
  const [policyMap, setPolicyMap] = useState({});
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    const res = await getAllCustomers();

    const usersWithPolicies = [];

    for (let c of res.data) {
      const policies = await getCustomerPolicies(c.id);

      if (policies.data.length > 0) {
        usersWithPolicies.push({
          ...c,
          policies: policies.data
        });
      }
    }

    setCustomers(usersWithPolicies);
  };

  return (
    <div className="admin-container">
      <h2 className="page-title">
        Acquired Customers
      </h2>

      {/* CUSTOMER TABLE */}
      <table className="customer-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Policies</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((c) => (
            <tr key={c.id}>
              <td>{c.username}</td>
              <td>{c.policies.length}</td>
              <td>
                <button
                  className="btn-view"
                  onClick={() =>
                    setSelectedCustomer(c)
                  }
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* POLICY PANEL */}
      {selectedCustomer && (
        <>
          <h3 className="section-title">
            Policies of {selectedCustomer.username}
          </h3>

          <div className="policy-grid">
            {selectedCustomer.policies.map((p) => (
              <PolicyCard
                key={p.id}
                policy={p}
                isAdmin={false}
                showAcquireButton={false}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default AdminCustomerPolicies;
