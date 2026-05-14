import { useState } from "react";

import { useForm } from "react-hook-form";

import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Check,
} from "lucide-react";

import CreateGroupUsers from "./CreateGroupUsers";

import "./CreateGroupPage.css";

export default function CreateGroupPage() {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] =
    useState(1);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm({
    defaultValues: {
      groupName: "",
      description: "",
      selectedUsers: [],
    },
  });

  const description =
    watch("description") || "";

  /* =========================
      CREATE GROUP
  ========================= */

  const onSubmit = (data) => {
    console.log(
      "Created Group:",
      data
    );

    // NAVIGATE TO USER ROLE HOME

    navigate("/UsersRoles", {
  state: {
    currentStep: 2,
  },
});
  };

  /* =========================
      NEXT STEP
  ========================= */

  const handleNext = async () => {
    const valid = await trigger([
      "groupName",
    ]);

    if (valid) {
      setCurrentStep(2);
    }
  };

  /* =========================
      BACK
  ========================= */

  const handleBack = () => {
    setCurrentStep(1);
  };

  return (
    <div className="create-group-wrapper">
      {/* =========================
          HEADER
      ========================= */}

      <div className="create-group-topbar">
        <div className="create-group-left">
          <button className="create-group-back-btn">
            <ArrowLeft size={22} />
          </button>

          <div>
            <h2 className="create-group-title">
              Create New Group
            </h2>

            <p className="create-group-subtitle">
              Invite will be sent to the
              users
            </p>
          </div>
        </div>

        <div className="create-group-actions">
          <button className="create-group-cancel-btn">
            Cancel
          </button>

          {currentStep === 1 ? (
            <button
              type="button"
              className="create-group-next-btn"
              onClick={handleNext}
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              className="create-group-next-btn"
              onClick={handleSubmit(
                onSubmit
              )}
            >
              Create Group
            </button>
          )}
        </div>
      </div>

      {/* =========================
          STEPPER
      ========================= */}

      <div className="create-group-stepper-wrapper">
        <div className="create-group-stepper">
          {/* STEP 1 */}

          <div className="create-group-step-item">
            <div className="create-group-step-circle active">
              {currentStep > 1 ? (
                <Check size={14} />
              ) : (
                "1"
              )}
            </div>

            <span className="create-group-active-text">
              Group Details
            </span>
          </div>

          <div className="create-group-step-line">
            {">"}
          </div>

          {/* STEP 2 */}

          <div className="create-group-step-item">
            <div
              className={`create-group-step-circle ${
                currentStep >= 2
                  ? "active"
                  : ""
              }`}
            >
              2
            </div>

            <span
              className={
                currentStep >= 2
                  ? "create-group-active-text"
                  : ""
              }
            >
              Select Users
            </span>
          </div>
        </div>
      </div>

      {/* =========================
          FORM
      ========================= */}

      <form className="create-group-form-wrapper">
        {/* STEP 1 */}

        {currentStep === 1 && (
          <div className="create-group-card">
            <h3 className="create-group-card-title">
              Group Details
            </h3>

            {/* GROUP NAME */}

            <div className="create-group-field">
              <label className="create-group-label">
                Group Name
              </label>

              <input
                type="text"
                placeholder="Enter Group Name"
                className="create-group-input"
                {...register(
                  "groupName",
                  {
                    required:
                      "Group Name is required",
                  }
                )}
              />

              {errors.groupName && (
                <span className="create-group-error">
                  {
                    errors
                      .groupName
                      .message
                  }
                </span>
              )}
            </div>

            {/* DESCRIPTION */}

            <div className="create-group-field">
              <label className="create-group-label">
                Description
                <span>
                  (Optional)
                </span>
              </label>

              <textarea
                maxLength={280}
                placeholder="Enter Description"
                className="create-group-textarea"
                {...register(
                  "description"
                )}
              />

              <div className="create-group-char-count">
                {
                  description.length
                }{" "}
                / 280
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 */}

        {currentStep === 2 && (
          <div
            className={
              currentStep === 2
                ? "create-group-card create-group-card-full"
                : "create-group-card"
            }
          >
            <CreateGroupUsers />
          </div>
        )}
      </form>
    </div>
  );
}