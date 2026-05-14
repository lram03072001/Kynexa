import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./CreatePolicy.css";

import {
  Plus,
  X,
} from "lucide-react";

export default function PoliciesPage() {
  const [policyModalOpen, setPolicyModalOpen] =
    useState(false);

  const [
    selectedPolicyOption,
    setSelectedPolicyOption,
  ] = useState("");

  const navigate = useNavigate();

  const handlePolicySelect = (type) => {
    setSelectedPolicyOption(type);

    setPolicyModalOpen(false);

    navigate("/create-policy");
  };

  return (
    <>
      <div className="policy-page-wrapper">

        {/* HEADER */}

        <div className="policy-top-header">

          <div>
            <h2 className="policy-main-title">
              Policies
            </h2>

            <p className="policy-main-description">
              View and manage policies that
              control access to your data.
            </p>
          </div>

          <button
            className="policy-create-top-btn"
            onClick={() =>
              setPolicyModalOpen(true)
            }
          >
            <Plus size={16} />
            Create Policies
          </button>
        </div>

        {/* EMPTY STATE */}

        <div className="policy-empty-state">

          <div className="policy-empty-icon">
            <img
              src="./image/DocIcon.svg"
              alt="Document Icon"
            />
          </div>

          <h3>
            No Policies Created
          </h3>

          <p>
            Policies help manage permissions
            and access. Create one to get
            started.
          </p>

          <button
            className="policy-create-center-btn"
            onClick={() =>
              setPolicyModalOpen(true)
            }
          >
            <Plus size={16} />
            Create Policy
          </button>
        </div>
      </div>

      {/* MODAL */}

      {policyModalOpen && (
        <div className="policy-modal-overlay">

          <div className="policy-create-modal">

            {/* CLOSE */}

            <button
              className="policy-close-btn"
              onClick={() =>
                setPolicyModalOpen(false)
              }
            >
              <X size={20} />
            </button>

            {/* TITLE */}

            <h2>
              Create Policy
            </h2>

            <p className="policy-modal-subtitle">
              Select how you want to create a
              policy
            </p>

            {/* OPTIONS */}

            <div className="policy-option-list">

              {/* MANUAL */}

              <div
                className={`policy-option-card ${
                  selectedPolicyOption ===
                  "MANUAL"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  handlePolicySelect(
                    "MANUAL"
                  )
                }
              >

                <div className="policy-option-icon policy-option-blue">

                  <img
                    src="./image/edit-Icon.svg"
                    alt="Edit Icon"
                  />
                </div>

                <h3>
                  Create Manually
                </h3>

                <p>
                  Configure policy rules,
                  conditions, and access
                  settings.
                </p>
              </div>

              {/* TEMPLATE */}

              <div
                className={`policy-option-card ${
                  selectedPolicyOption ===
                  "TEMPLATE"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  handlePolicySelect(
                    "TEMPLATE"
                  )
                }
              >

                <div className="policy-option-icon">

                  <img
                    src="./image/template-Icon.svg"
                    alt="Template Icon"
                  />
                </div>

                <h3>
                  Use Template
                </h3>

                <p>
                  Start with a predefined
                  policy and customize it to
                  match your needs.
                </p>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}