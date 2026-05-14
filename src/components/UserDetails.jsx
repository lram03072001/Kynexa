import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useState } from "react";

import {
  ArrowLeft,
  MoreVertical,
  UserPlus,
  Pencil,
  Trash2,
  Users,
  Search,
} from "lucide-react";

import "./UserDetails.css";

import AccessPermission from "./AccessPermission";
import DetailsComponent from "./DetailsComponent";
import LogsComponent from "./LogsComponent";

export default function UserDetails() {

  const location = useLocation();

  const navigate = useNavigate();

  const user = location.state?.user;

  /* =========================================
     STATES
  ========================================= */

  const [activeTab, setActiveTab] =
    useState("details");

  const [showMenu, setShowMenu] =
    useState(false);

  const [showDrawer, setShowDrawer] =
    useState(false);

  const [showGroupModal, setShowGroupModal] =
    useState(false);

  const [showDeactivateModal, setShowDeactivateModal] =
    useState(false);

  const [showRemoveModal, setShowRemoveModal] =
    useState(false);

  const [isDeactivated, setIsDeactivated] =
    useState(false);

  const [groupSearch, setGroupSearch] =
    useState("");

  const [showDropdown, setShowDropdown] =
    useState(false);

  const [groupRows, setGroupRows] =
    useState([
      {
        name: "Admin",
        users: 15,
      },
      {
        name: "Data Team",
        users: 4,
      },
    ]);

  const [selectedGroups, setSelectedGroups] =
    useState([
      "Product Management",
      "Executive Team",
      "Customer Success",
    ]);

  /* =========================================
     GROUPS
  ========================================= */

  const groups = [
    "Product Management",
    "Executive Team",
    "Customer Success",
    "Regional Sales",
    "Global Marketing",
  ];

  const filteredGroups =
    groups.filter((group) =>
      group
        .toLowerCase()
        .includes(
          groupSearch.toLowerCase()
        )
    );

  /* =========================================
     TOGGLE GROUP
  ========================================= */

  const toggleGroup = (group) => {

    if (
      selectedGroups.includes(group)
    ) {

      setSelectedGroups(
        selectedGroups.filter(
          (g) => g !== group
        )
      );

    } else {

      setSelectedGroups([
        ...selectedGroups,
        group,
      ]);
    }
  };

  /* =========================================
     ADD GROUPS
  ========================================= */

  const handleAddGroups = () => {

    const updatedRows = [
      ...groupRows,
    ];

    selectedGroups.forEach(
      (selectedGroup) => {

        const existingGroup =
          updatedRows.find(
            (group) =>
              group.name ===
              selectedGroup
          );

        if (existingGroup) {

          existingGroup.users += 1;

        } else {

          updatedRows.push({
            name: selectedGroup,
            users: 1,
          });
        }
      }
    );

    setGroupRows(updatedRows);

    setShowGroupModal(false);

    setShowDropdown(false);

    setGroupSearch("");
  };

  /* =========================================
     EDIT FORM
  ========================================= */

  const [editForm, setEditForm] =
    useState({
      firstName:
        user?.name?.split(" ")[0] || "",

      secondName:
        user?.name?.split(" ")[1] || "",

      email:
        user?.email || "",

      role:
        user?.role || "Admin",
    });

  if (!user) {
    return <div>No User Found</div>;
  }

  return (
    <div className="userdetails-page">

      {/* =========================================
          HEADER
      ========================================= */}

      <div className="userdetails-topbar">

        <div className="userdetails-profile-section">

          <button
            className="userdetails-back-btn"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={18} />
          </button>

          <div className="userdetails-avatar">

            {user.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>

          <div className="userdetails-user-info">

            <div className="userdetails-name-row">

              <h2>
                {user.name}
              </h2>

              <div className="userdetails-badges">

                <span className="userdetails-role-badge">
                  Guest User
                </span>

                {isDeactivated && (
                  <span className="userdetails-deactivated-badge">
                    Deactivated
                  </span>
                )}
              </div>
            </div>

            <p>
              {user.email}
            </p>
          </div>
        </div>

        {/* =========================================
            MENU
        ========================================= */}

        <div className="userdetails-menu-wrapper">

          <button
            className="userdetails-menu-btn"
            onClick={() =>
              setShowMenu(!showMenu)
            }
          >
            <MoreVertical size={18} />
          </button>

          {showMenu && (
            <div className="userdetails-dropdown">

              {/* EDIT */}

              <button
                onClick={() => {
                  setShowDrawer(true);
                  setShowMenu(false);
                }}
              >
                <Pencil size={14} />
                Edit Details
              </button>

              {/* ADD GROUP */}

              <button
                onClick={() => {
                  setShowGroupModal(true);
                  setShowMenu(false);
                }}
              >
                <Users size={14} />
                Add to Group
              </button>

              {/* DEACTIVATE */}

              <button
                onClick={() => {
                  setShowDeactivateModal(true);
                  setShowMenu(false);
                }}
              >
                <UserPlus size={14} />
                Deactivate User
              </button>

              {/* REMOVE */}

              <button
                className="danger"
                onClick={() => {
                  setShowRemoveModal(true);
                  setShowMenu(false);
                }}
              >
                <Trash2 size={14} />
                Remove User
              </button>
            </div>
          )}
        </div>
      </div>

      {/* =========================================
          TABS
      ========================================= */}

      <div className="userdetails-tabs">

        <button
          className={
            activeTab === "details"
              ? "active"
              : ""
          }
          onClick={() =>
            setActiveTab("details")
          }
        >
          Details
        </button>

        <button
          className={
            activeTab === "access"
              ? "active"
              : ""
          }
          onClick={() =>
            setActiveTab("access")
          }
        >
          Access Permission
        </button>

        <button
          className={
            activeTab === "logs"
              ? "active"
              : ""
          }
          onClick={() =>
            setActiveTab("logs")
          }
        >
          Logs
        </button>
      </div>

      {/* =========================================
          BODY
      ========================================= */}

      <div className="userdetails-body">

        {activeTab === "details" && (
          <DetailsComponent
            user={user}
            groupRows={groupRows}
          />
        )}

        {activeTab === "access" && (
          <AccessPermission />
        )}

        {activeTab === "logs" && (
          <LogsComponent />
        )}
      </div>

      {/* =========================================
          EDIT DRAWER
      ========================================= */}

      {showDrawer && (
        <div className="userdetails-drawer-overlay">

          <div className="userdetails-drawer">

            <div className="userdetails-drawer-header">
              <h3>Edit User</h3>
            </div>

            <div className="userdetails-drawer-body">

              <div className="userdetails-form-grid">

                <div className="userdetails-input-group">

                  <label>
                    First Name
                  </label>

                  <input
                    value={
                      editForm.firstName
                    }
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        firstName:
                          e.target.value,
                      })
                    }
                  />
                </div>

                <div className="userdetails-input-group">

                  <label>
                    Second Name
                  </label>

                  <input
                    value={
                      editForm.secondName
                    }
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        secondName:
                          e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="userdetails-input-group">

                <label>
                  Email ID
                </label>

                <input
                  value={editForm.email}
                  disabled
                />
              </div>

              <div className="userdetails-input-group">

                <label>
                  Role
                </label>

                <select
                  value={editForm.role}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      role:
                        e.target.value,
                    })
                  }
                >
                  <option>
                    Admin
                  </option>

                  <option>
                    Guest User
                  </option>

                  <option>
                    RAG User
                  </option>
                </select>
              </div>
            </div>

            <div className="userdetails-drawer-footer">

              <button
                className="drawer-cancel-btn"
                onClick={() =>
                  setShowDrawer(false)
                }
              >
                Cancel
              </button>

              <button
                className="drawer-save-btn"
                onClick={() =>
                  setShowDrawer(false)
                }
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          GROUP MODAL
      ========================================= */}

      {showGroupModal && (
        <div className="user-group-modal-overlay">

          <div className="user-group-modal">

            <div className="user-group-modal-header">

              <h3>
                Add user to group
              </h3>

              <button
                onClick={() => {
                  setShowGroupModal(false);
                  setGroupSearch("");
                }}
              >
                ×
              </button>
            </div>

            <div className="user-group-modal-body">

              <label>
                Search Group
              </label>

              <div className="user-group-dropdown">

                <div className="user-group-dropdown-input">

                  <input
                    type="text"
                    placeholder="Enter group name"
                    value={groupSearch}
                    onClick={() =>
                      setShowDropdown(true)
                    }
                    onChange={(e) => {

                      setGroupSearch(
                        e.target.value
                      );

                      setShowDropdown(true);
                    }}
                  />

                  <Search size={16} />
                </div>

                {/* DROPDOWN */}

                {showDropdown && (
                  <div className="user-group-dropdown-list">

                    <div className="user-group-options">

                      {filteredGroups.map(
                        (
                          group,
                          index
                        ) => (
                          <label
                            key={index}
                            className="user-group-dropdown-item"
                          >

                            <input
                              type="checkbox"
                              checked={selectedGroups.includes(
                                group
                              )}
                              onChange={() =>
                                toggleGroup(
                                  group
                                )
                              }
                            />

                            <span>
                              {group}
                            </span>
                          </label>
                        )
                      )}
                    </div>

                    <div className="user-group-dropdown-footer">

                      <button
                        className="dropdown-cancel-btn"
                        onClick={() =>
                          setShowDropdown(false)
                        }
                      >
                        Cancel
                      </button>

                      <button
                        className="dropdown-confirm-btn"
                        onClick={() =>
                          setShowDropdown(false)
                        }
                      >
                        Confirm
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* SELECTED GROUPS */}

              {selectedGroups.length >
                0 && (
                <div className="selected-group-wrapper">

                  <h4>
                    Selected Groups:
                  </h4>

                  <div className="selected-group-tags">

                    {selectedGroups.map(
                      (
                        group,
                        index
                      ) => (
                        <div
                          key={index}
                          className="selected-group-tag"
                        >

                          {group}

                          <span
                            onClick={() =>
                              toggleGroup(
                                group
                              )
                            }
                          >
                            ×
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="user-group-modal-footer">

              <button
                className="group-cancel-btn"
                onClick={() => {
                  setShowGroupModal(false);
                  setGroupSearch("");
                }}
              >
                Cancel
              </button>

              <button
                className="group-add-btn"
                onClick={handleAddGroups}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          DEACTIVATE MODAL
      ========================================= */}

      {showDeactivateModal && (
        <div className="deactivate-modal-overlay">

          <div className="deactivate-modal">

            <h3>
              Deactivate User
            </h3>

            <p>
              This will remove the user's
              access to the system.
              They can be reactivated
              at any time.
            </p>

            <div className="deactivate-modal-footer">

              <button
                className="deactivate-cancel-btn"
                onClick={() =>
                  setShowDeactivateModal(
                    false
                  )
                }
              >
                Cancel
              </button>

              <button
                className="deactivate-confirm-btn"
                onClick={() => {

                  setIsDeactivated(true);

                  setShowDeactivateModal(
                    false
                  );
                }}
              >
                Deactivate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          REMOVE USER MODAL
      ========================================= */}

      {showRemoveModal && (
        <div className="remove-user-overlay">

          <div className="remove-user-modal">

            <h3>
              Confirm Remove User
            </h3>

            <p>
              This will remove the user's
              access to all resources.
              This action cannot be undone.
            </p>

            <div className="remove-user-footer">

              <button
                className="remove-user-cancel-btn"
                onClick={() =>
                  setShowRemoveModal(
                    false
                  )
                }
              >
                Cancel
              </button>

              <button
                className="remove-user-confirm-btn"
                onClick={() => {

                  const existingUsers =
                    JSON.parse(
                      localStorage.getItem(
                        "users"
                      )
                    ) || [];

                  const updatedUsers =
                    existingUsers.filter(
                      (u) =>
                        u.email !==
                        user.email
                    );

                  localStorage.setItem(
                    "users",
                    JSON.stringify(
                      updatedUsers
                    )
                  );

                  navigate("/UsersRoles");
                }}
              >
                Remove User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}