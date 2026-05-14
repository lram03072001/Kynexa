import { useState } from "react";
import {
  ArrowLeft,
  Users,
  MoreVertical,
  ChevronDown,
  FileText,
} from "lucide-react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import "./GroupDetails.css";

export default function GroupDetails() {
  const navigate = useNavigate();

  const { state } = useLocation();

  const group = state?.group;

  const [activeTab, setActiveTab] =
    useState("users");

  /* =========================
      USERS DATA
  ========================= */

  const initialUsers =
    group?.members || [
      {
        id: 1,
        name: "Jerome Bell",
        email:
          "johndoe@example.com",
        role: "Admin",
        status: "Active",
        lastActive: "2 mins ago",
      },

      {
        id: 2,
        name: "Jenny Wilson",
        email:
          "janedoe@example.com",
        role:
          "Data Engineer",
        status:
          "Deactivated",
        lastActive: "-",
      },

      {
        id: 3,
        name: "Esther Howard",
        email:
          "pullxeyrs@gmail.com",
        role:
          "Data Steward",
        status: "Active",
        lastActive:
          "14 days ago",
      },

      {
        id: 4,
        name: "Bessie Cooper",
        email:
          "janedoe@example.com",
        role:
          "General User",
        status: "Active",
        lastActive:
          "14 days ago",
      },

      {
        id: 5,
        name: "Annette Black",
        email:
          "janedoe@example.com",
        role: "RAG User",
        status: "Pending",
        lastActive: "-",
      },
    ];

  const [usersData, setUsersData] =
    useState(initialUsers);

  /* =========================
      SEARCH & FILTER
  ========================= */

  const [searchTerm, setSearchTerm] =
    useState("");

  const [roleFilter, setRoleFilter] =
    useState("All Roles");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All Status");

  const [
    showRoleDropdown,
    setShowRoleDropdown,
  ] = useState(false);

  const [
    showStatusDropdown,
    setShowStatusDropdown,
  ] = useState(false);

  /* =========================
      ACTION
  ========================= */

  const [openActionId, setOpenActionId] =
    useState(null);

  /* =========================
      EDIT
  ========================= */

  const [showEditModal, setShowEditModal] =
    useState(false);

  const [selectedUser, setSelectedUser] =
    useState(null);

  /* =========================
      FILTERED USERS
  ========================= */

  const filteredUsers =
    usersData.filter((user) => {

      const matchesSearch =
        user.name
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          ) ||
        user.email
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      const matchesRole =
        roleFilter ===
          "All Roles" ||
        user.role ===
          roleFilter;

      const matchesStatus =
        statusFilter ===
          "All Status" ||
        user.status ===
          statusFilter;

      return (
        matchesSearch &&
        matchesRole &&
        matchesStatus
      );
    });

  /* =========================
      EDIT USER
  ========================= */

  const handleEditUser = (
    user
  ) => {

    setSelectedUser(user);

    setShowEditModal(true);

    setOpenActionId(null);
  };

  const handleSaveUser = () => {

    setUsersData((prev) =>
      prev.map((item) =>
        item.id ===
        selectedUser.id
          ? selectedUser
          : item
      )
    );

    setShowEditModal(false);
  };

  /* =========================
      DELETE USER
  ========================= */

  const handleDeleteUser = (
    id
  ) => {

    setUsersData((prev) =>
      prev.filter(
        (user) =>
          user.id !== id
      )
    );

    setOpenActionId(null);
  };

  return (
    <div className="groupdetails-wrapper">

      {/* HEADER */}

      <div className="groupdetails-header">

        <div className="groupdetails-top">

          <div
            className="groupdetails-back"
            onClick={() =>
              navigate(-1)
            }
          >
            <ArrowLeft size={20} />
          </div>

          <div>

            <h1>
              {group?.groupName ||
                "Product Management"}
            </h1>

            <div className="groupdetails-meta">

              <span>
                Users:
                <Users size={14} />
                {
                  usersData.length
                }
              </span>

              <span>|</span>

              <span>
                Created by:
                {" "}
                {group?.createdBy ||
                  "janedoe@example.com"}
              </span>

              <span>|</span>

              <span>
                Created on:
                {" "}
                {new Date(
                  group?.createdAt ||
                    "2026-03-12"
                ).toLocaleDateString(
                  "en-GB",
                  {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  }
                )}
              </span>

            </div>
          </div>
        </div>

        <button className="groupdetails-menu-btn">
          <MoreVertical size={18} />
        </button>

      </div>

      {/* TABS */}

      <div className="groupdetails-tabs">

        <button
          className={`groupdetails-tab ${
            activeTab === "users"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActiveTab("users")
          }
        >
          <Users size={14} />
          Users
        </button>

        <button
          className={`groupdetails-tab ${
            activeTab === "logs"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActiveTab("logs")
          }
        >
          <FileText size={14} />
          Logs
        </button>

      </div>

      {/* USERS TAB */}

      {activeTab === "users" && (

        <div className="groupdetails-content-card">

          {/* TOOLBAR */}

          <div className="groupdetails-toolbar">

            {/* SEARCH */}

            <input
              type="text"
              placeholder="Search"
              className="groupdetails-search"
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(
                  e.target.value
                )
              }
            />

            {/* ROLE FILTER */}

            <div className="groupdetails-filter-wrapper">

              <button
                className="groupdetails-filter-btn"
                onClick={() =>
                  setShowRoleDropdown(
                    !showRoleDropdown
                  )
                }
              >
                {roleFilter}
                <ChevronDown size={16} />
              </button>

              {showRoleDropdown && (

                <div className="groupdetails-dropdown">

                  {[
                    "All Roles",
                    "Admin",
                    "Data Engineer",
                    "Data Steward",
                    "General User",
                    "RAG User",
                  ].map((role) => (
                    <div
                      key={role}
                      className="groupdetails-dropdown-item"
                      onClick={() => {
                        setRoleFilter(
                          role
                        );

                        setShowRoleDropdown(
                          false
                        );
                      }}
                    >
                      {role}
                    </div>
                  ))}

                </div>
              )}
            </div>

            {/* STATUS FILTER */}

            <div className="groupdetails-filter-wrapper">

              <button
                className="groupdetails-filter-btn"
                onClick={() =>
                  setShowStatusDropdown(
                    !showStatusDropdown
                  )
                }
              >
                {statusFilter}
                <ChevronDown size={16} />
              </button>

              {showStatusDropdown && (

                <div className="groupdetails-dropdown">

                  {[
                    "All Status",
                    "Active",
                    "Pending",
                    "Deactivated",
                  ].map((status) => (
                    <div
                      key={status}
                      className="groupdetails-dropdown-item"
                      onClick={() => {
                        setStatusFilter(
                          status
                        );

                        setShowStatusDropdown(
                          false
                        );
                      }}
                    >
                      {status}
                    </div>
                  ))}

                </div>
              )}
            </div>

          </div>

          {/* TABLE */}

          <div className="groupdetails-table-wrapper">

            <table className="groupdetails-table">

              <thead>
                <tr>
                  <th></th>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Last Active</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>

                {filteredUsers.map(
                  (user) => (
                    <tr key={user.id}>

                      <td>
                        <input type="checkbox" />
                      </td>

                      <td>

                        <div className="groupdetails-user-cell">

                          <div className="groupdetails-avatar">
                            {user.name
                              .split(" ")
                              .map(
                                (
                                  item
                                ) =>
                                  item[0]
                              )
                              .join("")}
                          </div>

                          {user.name}

                        </div>

                      </td>

                      <td>
                        {user.email}
                      </td>

                      <td>

                        <span className="groupdetails-role-pill">
                          {user.role}
                        </span>

                      </td>

                      <td>

                        <span
                          className={`groupdetails-status ${
                            user.status.toLowerCase()
                          }`}
                        >
                          {user.status}
                        </span>

                      </td>

                      <td>
                        {user.lastActive}
                      </td>

                      <td>

                        <div className="groupdetails-action-wrapper">

                          <button
                            className="groupdetails-action-btn"
                            onClick={() =>
                              setOpenActionId(
                                openActionId ===
                                  user.id
                                  ? null
                                  : user.id
                              )
                            }
                          >
                            <MoreVertical size={18} />
                          </button>

                          {openActionId ===
                            user.id && (

                            <div className="groupdetails-action-menu">

                              <button
                                onClick={() =>
                                  handleEditUser(
                                    user
                                  )
                                }
                              >
                                Edit
                              </button>

                              <button
                                className="delete"
                                onClick={() =>
                                  handleDeleteUser(
                                    user.id
                                  )
                                }
                              >
                                Delete
                              </button>

                            </div>
                          )}

                        </div>

                      </td>

                    </tr>
                  )
                )}

              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* LOGS TAB */}

      {activeTab === "logs" && (

        <div className="groupdetails-content-card">

          <div className="groupdetails-table-wrapper">

            <table className="groupdetails-table">

              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Subject</th>
                  <th>Resource</th>
                  <th>Resource Type</th>
                  <th>Decision</th>
                  <th>Reason</th>
                </tr>
              </thead>

              <tbody>

                {[
                  {
                    time:
                      "03-24-2026; 10:02:25",
                    subject:
                      "Sudin Giri",
                    role:
                      "Guest User",
                    resource:
                      "LEM Lifting and Equipment Matrix - Sep...",
                    type:
                      "document_chunk",
                    decision:
                      "Allowed",
                    reason:
                      "No applicable FGAC policies found",
                  },

                  {
                    time:
                      "04-01-2026; 11:15:30",
                    subject:
                      "Anita Sharma",
                    role:
                      "Admin",
                    resource:
                      "Safety Standards Review 2025.docx",
                    type:
                      "document_chunk",
                    decision:
                      "Allowed",
                    reason:
                      "FGAC policy violation detected",
                  },

                  {
                    time:
                      "03-24-2026; 11:15:47",
                    subject:
                      "Jane Doe",
                    role:
                      "Data Steward",
                    resource:
                      "Risk Assessment Report 2025.pdf",
                    type:
                      "data_snapshot",
                    decision:
                      "Denied",
                    reason:
                      "Policy violation detected",
                  },
                ].map(
                  (
                    log,
                    index
                  ) => (
                    <tr key={index}>

                      <td>
                        {log.time}
                      </td>

                      <td>

                        <div className="groupdetails-log-user">

                          <span>
                            {log.subject}
                          </span>

                          <small>
                            {log.role}
                          </small>

                        </div>

                      </td>

                      <td>
                        {log.resource}
                      </td>

                      <td>
                        {log.type}
                      </td>

                      <td>

                        <span
                          className={`groupdetails-decision ${
                            log.decision.toLowerCase()
                          }`}
                        >
                          {log.decision}
                        </span>

                      </td>

                      <td>
                        {log.reason}
                      </td>

                    </tr>
                  )
                )}

              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}

      {showEditModal && (

        <div className="groupdetails-modal-overlay">

          <div className="groupdetails-modal">

            <h3>
              Edit User
            </h3>

            <input
              value={
                selectedUser?.name
              }
              onChange={(e) =>
                setSelectedUser({
                  ...selectedUser,
                  name:
                    e.target.value,
                })
              }
            />

            <input
              value={
                selectedUser?.email
              }
              onChange={(e) =>
                setSelectedUser({
                  ...selectedUser,
                  email:
                    e.target.value,
                })
              }
            />

            <select
              value={
                selectedUser?.role
              }
              onChange={(e) =>
                setSelectedUser({
                  ...selectedUser,
                  role:
                    e.target.value,
                })
              }
            >
              <option>
                Admin
              </option>

              <option>
                Data Engineer
              </option>

              <option>
                Data Steward
              </option>

              <option>
                General User
              </option>

              <option>
                RAG User
              </option>

            </select>

            <select
              value={
                selectedUser?.status
              }
              onChange={(e) =>
                setSelectedUser({
                  ...selectedUser,
                  status:
                    e.target.value,
                })
              }
            >
              <option>
                Active
              </option>

              <option>
                Pending
              </option>

              <option>
                Deactivated
              </option>

            </select>

            <div className="groupdetails-modal-actions">

              <button
                onClick={() =>
                  setShowEditModal(
                    false
                  )
                }
              >
                Cancel
              </button>

              <button
                className="save"
                onClick={
                  handleSaveUser
                }
              >
                Save
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}