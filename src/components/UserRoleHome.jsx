import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  UserPlus,
  ShieldCheck,
  ChevronDown,
  Plus,
  FolderPlus,
  BadgePlus,
  MoreVertical,
} from "lucide-react";

import "./UserRoleHome.css";

export default function UserRoleHome() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] =
    useState("users");

  const [showDropdown, setShowDropdown] =
    useState(false);

  const [searchQuery, setSearchQuery] =
    useState("");

  const [filterOption, setFilterOption] =
    useState("All");

  const [showFilterMenu, setShowFilterMenu] =
    useState(false);

  const [showActionMenu, setShowActionMenu] =
    useState(false);

  const [actionMenuOpenId, setActionMenuOpenId] =
    useState(null);

  const [showEditDrawer, setShowEditDrawer] =
    useState(false);

  const [editForm, setEditForm] =
    useState({
      id: null,
      firstName: "",
      lastName: "",
      email: "",
      role: "",
    });

  const [showDeleteConfirm, setShowDeleteConfirm] =
    useState(false);

  const [deleteCandidate, setDeleteCandidate] =
    useState(null);

  const [groupSearchQuery, setGroupSearchQuery] =
  useState("");

const [groupFilterOption, setGroupFilterOption] =
  useState("All");

const [
  showGroupFilterMenu,
  setShowGroupFilterMenu,
] = useState(false);

const [
  showGroupActionMenu,
  setShowGroupActionMenu,
] = useState(false);

  /* =========================
      USERS JSON
  ========================= */

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Jerome Bell",
      email: "johndoe@example.com",
      role: "Admin",
      group: "Admins, Marketing Team",
      status: "Pending",
      lastActive: "-",
    },

    {
      id: 2,
      name: "Kody Fisher",
      email: "johndoe@example.com",
      role: "Admin",
      group: "Admins, Sales Team",
      status: "Pending",
      lastActive: "-",
    },

    {
      id: 3,
      name: "Jenny Wilson",
      email: "johndoe@example.com",
      role: "Admin",
      group: "Admins, IT Team, +3",
      status: "Pending",
      lastActive: "-",
    },

    {
      id: 4,
      name: "Annette Black",
      email: "janedoe@example.com",
      role: "RAG User",
      group: "Admins, Finance Team",
      status: "Pending",
      lastActive: "-",
    },
  ]);

  /* =========================
      USER GROUPS JSON
  ========================= */

  const [userGroups, setUserGroups] =
    useState([
      {
        id: 1,
        groupName:
          "Product Management",
        users: [
          "Jerome Bell",
          "Jenny Wilson",
          "Annette Black",
          "Jacob Jones",
          "Courtney Henry",
        ],
        createdBy:
          "janedoe@example.com",
        createdAt:
          "2026-03-12T10:00:00Z",
      },

      {
        id: 2,
        groupName:
          "Executive Team",
        users: [
          "Brooklyn Simmons",
          "Bessie Cooper",
          "Kristin Watson",
          "Jenny Wilson",
          "Jerome Bell",
        ],
        createdBy:
          "charlie.wilson@example.com",
        createdAt:
          "2027-02-15T10:00:00Z",
      },

      {
        id: 3,
        groupName:
          "Customer Success",
        users: [
          "Jacob Jones",
          "Courtney Henry",
          "Bessie Cooper",
          "Annette Black",
          "Jenny Wilson",
          "Jerome Bell",
          "Brooklyn Simmons",
        ],
        createdBy:
          "david.garcia@example.com",
        createdAt:
          "2027-02-28T10:00:00Z",
      },

      {
        id: 4,
        groupName:
          "Regional Sales",
        users: [
          "Jerome Bell",
          "Jacob Jones",
          "Courtney Henry",
          "Jenny Wilson",
        ],
        createdBy:
          "bob.johnson@example.com",
        createdAt:
          "2027-02-01T10:00:00Z",
      },

      {
        id: 5,
        groupName:
          "Global Marketing",
        users: [
          "Jerome Bell",
          "Jenny Wilson",
          "Annette Black",
          "Jacob Jones",
          "Courtney Henry",
          "Brooklyn Simmons",
          "Kristin Watson",
          "Bessie Cooper",
          "Kody Fisher",
          "Esther Howard",
        ],
        createdBy:
          "alice.miller@example.com",
        createdAt:
          "2027-01-22T10:00:00Z",
      },
    ]);

  /* =========================
      TABS
  ========================= */

  const tabs = [
    {
      id: "users",
      label: "Users",
      icon: <Users size={16} />,
    },

    {
      id: "groups",
      label: "User Groups",
      icon: (
        <FolderPlus size={16} />
      ),
    },

    {
      id: "roles",
      label: "Roles",
      icon: (
        <ShieldCheck size={16} />
      ),
    },
  ];

  /* =========================
      FILTER USERS
  ========================= */
  const filteredGroups =
  userGroups.filter((group) => {
    const query =
      groupSearchQuery.toLowerCase();

    const target =
      `${group.groupName} ${group.createdBy}`.toLowerCase();

    const matchesSearch =
      query === "" ||
      target.includes(query);

    const matchesFilter =
      groupFilterOption === "All" ||
      (groupFilterOption ===
        "Small Groups" &&
        group.users.length <= 5) ||
      (groupFilterOption ===
        "Large Groups" &&
        group.users.length > 5);

    return (
      matchesSearch &&
      matchesFilter
    );
  });
  const filteredUsers =
    users.filter((user) => {
      const query =
        searchQuery.toLowerCase();

      const target =
        `${user.name} ${user.email} ${user.group} ${user.role}`.toLowerCase();

      const matchesSearch =
        query === "" ||
        target.includes(query);

      const matchesFilter =
        filterOption === "All" ||
        filterOption ===
          user.status ||
        filterOption ===
          user.role;

      return (
        matchesSearch &&
        matchesFilter
      );
    });

  /* =========================
      EDIT USER
  ========================= */

  const handleOpenEdit = (
    user
  ) => {
    const [
      firstName,
      lastName,
    ] = user.name.split(" ");

    setEditForm({
      id: user.id,
      firstName,
      lastName:
        lastName || "",
      email: user.email,
      role: user.role,
    });

    setShowEditDrawer(true);

    setActionMenuOpenId(null);
  };

  const handleSaveEdit = () => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === editForm.id
          ? {
              ...user,
              name: `${editForm.firstName} ${editForm.lastName}`,
              email:
                editForm.email,
              role:
                editForm.role,
            }
          : user
      )
    );

    setShowEditDrawer(false);
  };

  /* =========================
      DELETE USER
  ========================= */

  const handleOpenDelete = (
    user
  ) => {
    setDeleteCandidate(user);

    setShowDeleteConfirm(true);

    setActionMenuOpenId(null);
  };

  const handleConfirmDelete =
    () => {
      setUsers((prev) =>
        prev.filter(
          (user) =>
            user.id !==
            deleteCandidate.id
        )
      );

      setDeleteCandidate(null);

      setShowDeleteConfirm(false);
    };

  const handleCancelDelete =
    () => {
      setDeleteCandidate(null);

      setShowDeleteConfirm(false);
    };

  return (
    <div className="users-page-wrapper">
      {/* HEADER */}

      <div className="users-header">
        <div>
          <h1>Users & Roles</h1>

          <p>
            Manage users, roles,
            and access scopes
          </p>
        </div>

        <div className="dropdown-container">
          <button
            className="add-new-btn"
            onClick={() =>
              setShowDropdown(
                !showDropdown
              )
            }
          >
            Add New

            <ChevronDown size={16} />
          </button>

          {showDropdown && (
            <div className="dropdown-menu">
              <div
                className="dropdown-item"
                onClick={() =>
                  navigate(
                    "/create-user"
                  )
                }
              >
                <UserPlus size={16} />
                <span>
                  Add user
                </span>
              </div>

              <div
                className="dropdown-item"
                onClick={() =>
                  navigate(
                    "/create-group"
                  )
                }
              >
                <FolderPlus size={16} />
                <span>
                  Create group
                </span>
              </div>

              <div
                className="dropdown-item"
                onClick={() =>
                  navigate(
                    "/create-role"
                  )
                }
              >
                <BadgePlus size={16} />
                <span>
                  Add role
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* TABS */}

      <div className="tabs-wrapper">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${
              activeTab === tab.id
                ? "active"
                : ""
            }`}
            onClick={() =>
              setActiveTab(
                tab.id
              )
            }
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* USERS TAB */}

      {activeTab === "users" && (
        <>
          {users.length > 0 ? (
            <div className="userrole-data-section">
              {/* Summary Cards */}

              <div className="userrole-summary-cards">
                <div className="userrole-summary-card">
                  <p>
                    Total Users
                  </p>

                  <h3>
                    {
                      users.length
                    }
                  </h3>
                </div>

                <div className="userrole-summary-card">
                  <p>
                    Active Users
                  </p>

                  <h3>0</h3>
                </div>

                <div className="userrole-summary-card">
                  <p>
                    Inactive Users
                  </p>

                  <h3>0</h3>
                </div>

                <div className="userrole-summary-card">
                  <p>
                    Pending User
                  </p>

                  <h3>
                    {
                      users.filter(
                        (
                          user
                        ) =>
                          user.status ===
                          "Pending"
                      ).length
                    }
                  </h3>
                </div>
              </div>

              {/* TOOLBAR */}

              <div className="userrole-table-toolbar">
                <div className="userrole-toolbar-left">
                  <input
                    type="text"
                    placeholder="Search"
                    value={
                      searchQuery
                    }
                    onChange={(
                      e
                    ) =>
                      setSearchQuery(
                        e.target
                          .value
                      )
                    }
                  />
                </div>

                <div className="userrole-toolbar-right">
                  <div className="userrole-filter-wrapper">
                    <button
                      className="userrole-toolbar-btn"
                      onClick={() =>
                        setShowFilterMenu(
                          (
                            prev
                          ) =>
                            !prev
                        )
                      }
                    >
                      Filter
                      <ChevronDown
                        size={
                          14
                        }
                      />
                    </button>

                    {showFilterMenu && (
                      <div className="userrole-filter-menu">
                        {[
                          "All",
                          "Pending",
                          "Admin",
                          "RAG User",
                        ].map(
                          (
                            option
                          ) => (
                            <button
                              key={
                                option
                              }
                              className={`userrole-filter-item ${
                                filterOption ===
                                option
                                  ? "active"
                                  : ""
                              }`}
                              onClick={() => {
                                setFilterOption(
                                  option
                                );

                                setShowFilterMenu(
                                  false
                                );
                              }}
                            >
                              {
                                option
                              }
                            </button>
                          )
                        )}
                      </div>
                    )}
                  </div>

                  <div className="userrole-action-wrapper">
                    <button
                      className="userrole-toolbar-btn"
                      onClick={() =>
                        setShowActionMenu(
                          (
                            prev
                          ) =>
                            !prev
                        )
                      }
                    >
                      Action
                      <ChevronDown
                        size={
                          14
                        }
                      />
                    </button>

                    {showActionMenu && (
                      <div className="userrole-action-dropdown">
                        <button className="userrole-action-item">
                          Refresh
                        </button>

                        <button className="userrole-action-item">
                          Export CSV
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* USERS TABLE */}

              <div className="userrole-users-table-wrapper">
                <table className="userrole-users-table">
                  <thead>
                    <tr>
                      <th></th>
                      <th>
                        User
                      </th>
                      <th>
                        Email
                      </th>
                      <th>
                        Role
                      </th>
                      <th>
                        Group
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last
                        Active
                      </th>
                      <th>
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredUsers.map(
                      (user) => (
                        <tr
                          key={
                            user.id
                          }
                        >
                          <td>
                            <input type="checkbox" />
                          </td>

                          <td>
                            <div className="userrole-user-cell">
                              <span className="userrole-avatar">
                                {user.name
                                  .split(
                                    " "
                                  )
                                  .map(
                                    (
                                      part
                                    ) =>
                                      part[0]
                                  )
                                  .join(
                                    ""
                                  )}
                              </span>

                              <span className="userrole-user-link">
                                {
                                  user.name
                                }
                              </span>
                            </div>
                          </td>

                          <td>
                            {
                              user.email
                            }
                          </td>

                          <td>
                            <span className="userrole-role-pill">
                              {
                                user.role
                              }
                            </span>
                          </td>

                          <td>
                            {
                              user.group
                            }
                          </td>

                          <td>
                            <span className="userrole-status-badge">
                              {
                                user.status
                              }
                            </span>
                          </td>

                          <td>
                            {
                              user.lastActive
                            }
                          </td>

                          <td>
                            <div className="userrole-row-action">
                              <button className="userrole-action-menu">
                                <MoreVertical
                                  size={
                                    18
                                  }
                                />
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="userrole-content-section">
              <div className="userrole-empty-state">
                <div className="userrole-empty-icon-wrapper">
                  <Users size={52} />
                </div>

                <h2>
                  No User
                  Added
                </h2>

                <p>
                  Add users to
                  manage access
                  and
                  permissions.
                </p>

                <button
                  className="userrole-primary-action-btn"
                  onClick={() =>
                    navigate(
                      "/create-user"
                    )
                  }
                >
                  <Plus size={18} />
                  Add User
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* GROUPS TAB */}

    {activeTab === "groups" && (
  <>
    {userGroups.length >
    0 ? (
      <div className="userrole-data-section">

        {/* TOOLBAR */}

        <div className="userrole-table-toolbar">

          {/* SEARCH */}

          <div className="userrole-toolbar-left">
            <input
              type="text"
              placeholder="Search"
              value={groupSearchQuery}
              onChange={(e) =>
                setGroupSearchQuery(
                  e.target.value
                )
              }
            />
          </div>

          <div className="userrole-toolbar-right">

            {/* FILTER */}

            <div className="userrole-filter-wrapper">

              <button
                className="userrole-toolbar-btn"
                onClick={() =>
                  setShowGroupFilterMenu(
                    (prev) => !prev
                  )
                }
              >
                Filter
                <ChevronDown
                  size={14}
                />
              </button>

              {showGroupFilterMenu && (
                <div className="userrole-filter-menu">

                  {[
                    "All",
                    "Small Groups",
                    "Large Groups",
                  ].map((option) => (
                    <button
                      key={option}
                      className={`userrole-filter-item ${
                        groupFilterOption ===
                        option
                          ? "active"
                          : ""
                      }`}
                      onClick={() => {
                        setGroupFilterOption(
                          option
                        );

                        setShowGroupFilterMenu(
                          false
                        );
                      }}
                    >
                      {option}
                    </button>
                  ))}

                </div>
              )}
            </div>

            {/* ACTION */}

            <div className="userrole-action-wrapper">

              <button
                className="userrole-toolbar-btn"
                onClick={() =>
                  setShowGroupActionMenu(
                    (prev) => !prev
                  )
                }
              >
                Action
                <ChevronDown
                  size={14}
                />
              </button>

              {showGroupActionMenu && (
                <div className="userrole-action-dropdown">

                  <button
                    className="userrole-action-item"
                    onClick={() =>
                      setShowGroupActionMenu(
                        false
                      )
                    }
                  >
                    Refresh
                  </button>

                  <button
                    className="userrole-action-item"
                    onClick={() =>
                      setShowGroupActionMenu(
                        false
                      )
                    }
                  >
                    Export CSV
                  </button>

                </div>
              )}
            </div>

          </div>
        </div>

        {/* GROUP TABLE */}

        <div className="userrole-users-table-wrapper">

          <table className="userrole-users-table">

            <thead>
              <tr>
                <th>
                  <input type="checkbox" />
                </th>

                <th>
                  Group Name
                </th>

                <th>
                  Users
                </th>

                <th>
                  Created by
                </th>

                <th>
                  Created on
                </th>

                <th></th>
              </tr>
            </thead>

            <tbody>

              {filteredGroups.map(
                (group) => (
                  <tr
                    key={
                      group.id
                    }
                  >
                    <td>
                      <input type="checkbox" />
                    </td>

                    <td>

  <span
    className="groupdetails-link"
    onClick={() =>
      navigate(
        "/group-details",
        {
          state: {
            group,
          },
        }
      )
    }
  >
    {group.groupName}
  </span>

</td>

                    <td>
                      👥{" "}
                      {
                        group
                          .users
                          .length
                      }
                    </td>

                    <td>
                      {
                        group.createdBy
                      }
                    </td>

                    <td>
                      {new Date(
                        group.createdAt
                      ).toLocaleDateString(
                        "en-GB",
                        {
                          day: "2-digit",
                          month:
                            "short",
                          year:
                            "2-digit",
                        }
                      )}
                    </td>

                    <td>
                      <div className="userrole-row-action">

                        <button
                          className="userrole-action-menu"
                          onClick={() =>
                            setActionMenuOpenId(
                              (
                                prev
                              ) =>
                                prev ===
                                group.id
                                  ? null
                                  : group.id
                            )
                          }
                        >
                          <MoreVertical
                            size={
                              18
                            }
                          />
                        </button>

                        {actionMenuOpenId ===
                          group.id && (
                          <div className="userrole-row-menu">

                            <button className="userrole-row-menu-item">
                              Edit
                              Details
                            </button>

                            <button className="userrole-row-menu-item">
                              Add
                              Members
                            </button>

                            <button className="userrole-row-menu-item userrole-row-menu-delete">
                              Delete
                              Group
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
    ) : (
      <div className="userrole-content-section">
        <div className="userrole-empty-state">

          <div className="userrole-empty-icon-wrapper">
            <FolderPlus size={52} />
          </div>

          <h2>
            No user groups yet
          </h2>

          <p>
            Group users together
            to assign roles and
            manage access at
            scale
          </p>

          <button
            className="userrole-primary-action-btn"
            onClick={() =>
              navigate(
                "/create-group"
              )
            }
          >
            <Plus size={18} />
            Create Group
          </button>

        </div>
      </div>
    )}
  </>
)}

      {/* ROLES TAB */}

      {activeTab === "roles" && (
        <div className="userrole-content-section">
          <div className="userrole-empty-state">
            <div className="userrole-empty-icon-wrapper">
              <ShieldCheck size={52} />
            </div>

            <h2>
              No roles
              created
            </h2>

            <p>
              Create roles and
              assign
              permissions to
              users.
            </p>

            <button
              className="userrole-primary-action-btn"
              onClick={() =>
                navigate(
                  "/create-role"
                )
              }
            >
              <Plus size={18} />
              Add Role
            </button>
          </div>
        </div>
      )}
    </div>
  );
}