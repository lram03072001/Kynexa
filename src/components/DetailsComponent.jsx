import {
  MoreVertical,
  Users,
} from "lucide-react";

import "./DetailsComponent.css";

export default function DetailsComponent({
  user,
  groupRows,
}) {
  return (
    <div className="details-main-card">

      {/* USER INFO */}

      <h4 className="details-section-title">
        User Info:
      </h4>

      <div className="details-info-box">

        <div className="details-info-item">
          <label>Email ID</label>
          <p>{user.email}</p>
        </div>

        <div className="details-info-item">
          <label>Role</label>
          <p>{user.role}</p>
        </div>

        <div className="details-info-item">
          <label>Status</label>

          <span className="details-status-badge">
            Active
          </span>
        </div>

        <div className="details-info-item">
          <label>Added on:</label>
          <p>23 Jan, 2026</p>
        </div>

        <div className="details-info-item">
          <label>Added by:</label>
          <p>janedoe@example.com</p>
        </div>
      </div>

      {/* GROUP TABLE */}

      <div className="details-group-card">

        <h4 className="details-group-title">
          Groups Added to:
        </h4>

        <table className="details-group-table">

          <thead>
            <tr>
              <th>Date</th>
              <th>Users</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {groupRows.map(
              (
                group,
                index
              ) => (
                <tr key={index}>

                  <td>
                    {group.name}
                  </td>

                  <td>
                    <div className="details-users-cell">
                      <Users size={14} />
                      {group.users}
                    </div>
                  </td>

                  <td>
                    <MoreVertical size={16} />
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}