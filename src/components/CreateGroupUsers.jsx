import { useMemo, useState } from "react";

import {
  Search,
  ChevronDown,
  X,
} from "lucide-react";

import "./CreateGroupUsers.css";

export default function CreateGroupUsers() {
  const [selectedUsers, setSelectedUsers] =
    useState([]);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [selectedRole, setSelectedRole] =
    useState("All Roles");

  const [currentPage, setCurrentPage] =
    useState(1);

  const itemsPerPage = 10;

  const users = [
    {
      id: 1,
      name: "Jerome Bell",
      email: "johndoe@example.com",
      role: "Admin",
      group: "Admins, Data Team",
      avatar:
        "https://i.pravatar.cc/40?img=1",
    },
    {
      id: 2,
      name: "Jenny Wilson",
      email: "janedoe@example.com",
      role: "Data Engineer",
      group: "-",
      avatar:
        "https://i.pravatar.cc/40?img=2",
    },
    {
      id: 3,
      name: "Esther Howard",
      email: "pullxeyrs@gmail.com",
      role: "Data Steward",
      group: "Governance Team",
      avatar:
        "https://i.pravatar.cc/40?img=3",
    },
    {
      id: 4,
      name: "Bessie Cooper",
      email: "janedoe@example.com",
      role: "General User",
      group: "-",
      avatar:
        "https://i.pravatar.cc/40?img=4",
    },
    {
      id: 5,
      name: "Brooklyn Simmons",
      email: "janedoe@example.com",
      role: "Guest",
      group: "Data Team",
      avatar:
        "https://i.pravatar.cc/40?img=5",
    },
    {
      id: 6,
      name: "Kristin Watson",
      email: "pullxeyrs@gmail.com",
      role: "RAG User",
      group: "Data Team",
      avatar:
        "https://i.pravatar.cc/40?img=6",
    },
    {
      id: 7,
      name: "Courtney Henry",
      email: "janedoe@example.com",
      role: "General User",
      group: "Governance Team",
      avatar:
        "https://i.pravatar.cc/40?img=7",
    },
    {
      id: 8,
      name: "Jacob Jones",
      email: "pullxeyrs@gmail.com",
      role: "Data Steward",
      group: "Admins, Data Team",
      avatar:
        "https://i.pravatar.cc/40?img=8",
    },
    {
      id: 9,
      name: "Annette Black",
      email: "janedoe@example.com",
      role: "RAG User",
      group: "Admins, Data Team",
      avatar:
        "https://i.pravatar.cc/40?img=9",
    },
    {
      id: 10,
      name: "Guy Hawkins",
      email: "guy@example.com",
      role: "Admin",
      group: "Admins",
      avatar:
        "https://i.pravatar.cc/40?img=10",
    },
    {
      id: 11,
      name: "Albert Flores",
      email: "albert@example.com",
      role: "Guest",
      group: "Data Team",
      avatar:
        "https://i.pravatar.cc/40?img=11",
    },
    {
      id: 12,
      name: "Savannah Nguyen",
      email: "savannah@example.com",
      role: "Data Engineer",
      group: "Governance Team",
      avatar:
        "https://i.pravatar.cc/40?img=12",
    },
  ];

  const roles = [
    "All Roles",
    "Admin",
    "Data Engineer",
    "Data Steward",
    "General User",
    "Guest",
    "RAG User",
  ];

  /* =========================
      SEARCH + FILTER
  ========================= */

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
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
        selectedRole === "All Roles"
          ? true
          : user.role === selectedRole;

      return (
        matchesSearch && matchesRole
      );
    });
  }, [
    users,
    searchTerm,
    selectedRole,
  ]);

  /* =========================
      PAGINATION
  ========================= */

  const totalPages = Math.ceil(
    filteredUsers.length /
      itemsPerPage
  );

  const startIndex =
    (currentPage - 1) *
    itemsPerPage;

  const endIndex =
    startIndex + itemsPerPage;

  const paginatedUsers =
    filteredUsers.slice(
      startIndex,
      endIndex
    );

  /* =========================
      SELECT USER
  ========================= */

  const toggleUser = (user) => {
    const exists = selectedUsers.find(
      (u) => u.id === user.id
    );

    if (exists) {
      setSelectedUsers((prev) =>
        prev.filter(
          (item) =>
            item.id !== user.id
        )
      );
    } else {
      setSelectedUsers((prev) => [
        ...prev,
        user,
      ]);
    }
  };

  const removeUser = (id) => {
    setSelectedUsers((prev) =>
      prev.filter(
        (user) => user.id !== id
      )
    );
  };

  const isSelected = (id) => {
    return selectedUsers.some(
      (user) => user.id === id
    );
  };

  return (
    <div className="group-users-page">
      <div className="group-users-body">
        {/* LEFT PANEL */}

        <div className="group-users-left-panel">
          <h3>Select Users</h3>

          {/* SEARCH + FILTER */}

          <div className="group-users-filters">
            {/* SEARCH */}

            <div className="search-box">
              <Search size={16} />

              <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(
                    e.target.value
                  );

                  setCurrentPage(1);
                }}
              />
            </div>

            {/* FILTER */}

            <div className="role-filter">
              <select
                className="role-select"
                value={selectedRole}
                onChange={(e) => {
                  setSelectedRole(
                    e.target.value
                  );

                  setCurrentPage(1);
                }}
              >
                {roles.map((role) => (
                  <option
                    key={role}
                    value={role}
                  >
                    {role}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={14}
                className="dropdown-icon"
              />
            </div>
          </div>

          {/* TABLE */}

          <div className="users-table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th></th>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Group</th>
                </tr>
              </thead>

              <tbody>
                {paginatedUsers.length >
                0 ? (
                  paginatedUsers.map(
                    (user) => (
                      <tr
                        key={user.id}
                        className={
                          isSelected(
                            user.id
                          )
                            ? "selected-row"
                            : ""
                        }
                      >
                        <td>
                          <input
                            type="checkbox"
                            checked={isSelected(
                              user.id
                            )}
                            onChange={() =>
                              toggleUser(
                                user
                              )
                            }
                          />
                        </td>

                        <td>
                          <div className="user-info">
                            <img
                              src={
                                user.avatar
                              }
                              alt={
                                user.name
                              }
                            />

                            <span>
                              {
                                user.name
                              }
                            </span>
                          </div>
                        </td>

                        <td>
                          {user.email}
                        </td>

                        <td>
                          <span className="role-badge">
                            {
                              user.role
                            }
                          </span>
                        </td>

                        <td>
                          {user.group}
                        </td>
                      </tr>
                    )
                  )
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      style={{
                        textAlign:
                          "center",
                        padding:
                          "24px",
                      }}
                    >
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* FOOTER */}

          <div className="table-footer">
            <span>
              {filteredUsers.length ===
              0
                ? 0
                : startIndex + 1}{" "}
              -{" "}
              {Math.min(
                endIndex,
                filteredUsers.length
              )}{" "}
              of{" "}
              {filteredUsers.length}{" "}
              items
            </span>

            <div className="pagination">
              <span>
                {itemsPerPage}{" "}
                results/page
              </span>

              {/* PREVIOUS */}

              <button
                disabled={
                  currentPage === 1
                }
                onClick={() =>
                  setCurrentPage(
                    (prev) =>
                      prev - 1
                  )
                }
              >
                {"<"}
              </button>

              {/* PAGE COUNT */}

              <span>
                {currentPage} /{" "}
                {totalPages || 1}
              </span>

              {/* NEXT */}

              <button
                disabled={
                  currentPage ===
                    totalPages ||
                  totalPages === 0
                }
                onClick={() =>
                  setCurrentPage(
                    (prev) =>
                      prev + 1
                  )
                }
              >
                {">"}
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}

        <div className="group-users-right-panel">
          {selectedUsers.length ===
          0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <Search size={36} />
              </div>

              <h4>
                This group has no users
              </h4>

              <p>
                Add users by searching
                and selecting them
              </p>
            </div>
          ) : (
            <>
              <div className="selected-header">
                <div>
                  <h4>
                    Selected Users
                  </h4>

                  <p>
                    {
                      selectedUsers.length
                    }{" "}
                    Users
                  </p>
                </div>

                <button
                  onClick={() =>
                    setSelectedUsers([])
                  }
                >
                  Remove all
                </button>
              </div>

              <div className="selected-users-list">
                {selectedUsers.map(
                  (user) => (
                    <div
                      className="selected-user-card"
                      key={user.id}
                    >
                      <div className="selected-user-left">
                        <img
                          src={
                            user.avatar
                          }
                          alt={
                            user.name
                          }
                        />

                        <div>
                          <div className="selected-user-top">
                            <h5>
                              {
                                user.name
                              }
                            </h5>

                            <span>
                              {
                                user.role
                              }
                            </span>
                          </div>

                          <p>
                            {
                              user.email
                            }
                          </p>

                          <small>
                            {
                              user.group
                            }
                          </small>
                        </div>
                      </div>

                      <button
                        className="remove-user-btn"
                        onClick={() =>
                          removeUser(
                            user.id
                          )
                        }
                      >
                        <X size={14} />
                      </button>
                    </div>
                  )
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}