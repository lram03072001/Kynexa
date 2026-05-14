import { ChevronDown, ChevronUp, Database } from "lucide-react";
import { useState } from "react";

import "./AccessPermission.css";

export default function AccessPermission() {
  const [openSection, setOpenSection] = useState("data-source");

  const sections = [
    {
      id: "data-source",
      title: "Data Source",
    },
    {
      id: "data-assets",
      title: "Data Assets",
    },
    {
      id: "taxonomy",
      title: "Taxonomy Module",
    },
    {
      id: "policies",
      title: "Policies Module",
    },
    {
      id: "users",
      title: "Users & Roles Module",
    },
    {
      id: "rag",
      title: "RAG Module",
    },
  ];

  return (
    <div className="accesspermission-wrapper">
      {/* Role Card */}
      <div className="access-role-card">
        <div>
          <label>Role</label>
          <h4>Admin</h4>
        </div>

        <div className="access-role-icon">
          <Database size={20} />
        </div>
      </div>

      {/* Accordion */}
      <div className="accesspermission-list">
        {sections.map((section) => {
          const isOpen = openSection === section.id;

          return (
            <div
              key={section.id}
              className={`access-card ${isOpen ? "open" : ""}`}
            >
              <div
                className="access-card-header"
                onClick={() =>
                  setOpenSection(isOpen ? "" : section.id)
                }
              >
                <div>
                  <h4>{section.title}</h4>

                  <p>
                    Access and manage connected data
                    sources and integrations.
                  </p>
                </div>

                {isOpen ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </div>

              {isOpen && (
                <div className="access-card-body">
                  <div className="permission-item">
                    <div>
                      <h5>View Connections</h5>
                      <p>
                        View the list of all configured
                        data connections.
                      </p>
                    </div>

                    <span className="permission-check">✓</span>
                  </div>

                  <div className="permission-item">
                    <div>
                      <h5>Add New Connection</h5>
                      <p>
                        Create and configure new data
                        source connections.
                      </p>
                    </div>

                    <span className="permission-check">✓</span>
                  </div>

                  <div className="permission-item">
                    <div>
                      <h5>Edit Connection</h5>
                      <p>
                        Modify settings and configurations
                        of existing connections.
                      </p>
                    </div>

                    <span className="permission-check">✓</span>
                  </div>

                  <div className="permission-item">
                    <div>
                      <h5>Remove Connection</h5>
                      <p>
                        Remove existing data connections
                        from the system.
                      </p>
                    </div>

                    <span className="permission-check">✓</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}