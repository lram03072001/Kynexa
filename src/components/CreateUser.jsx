import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Plus,
  Trash2,
} from "lucide-react";

import "./CreateUser.css";

export default function CreateUser() {
  const navigate = useNavigate();
  const [isSending, setIsSending] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      users: [
        {
          role: "",
          firstName: "",
          lastName: "",
          email: "",
          group: "",
        },
      ],
    },
  });

  const {
    fields,
    append,
    remove,
  } = useFieldArray({
    control,
    name: "users",
  });

  const onSubmit = (data) => {
    console.log(data);
    setIsSending(true);
    // Simulate sending invites
    setTimeout(() => {
      setIsSending(false);
      navigate("/UsersRoles");
    }, 2000);
  };

  return (
    <div className="add-user-page">
      {/* HEADER */}

      <div className="add-user-header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate("/UsersRoles")}>
            <ArrowLeft size={22} />
          </button>

          <div>
            <h2>Add New User</h2>
            <p>Invite will be sent to the users</p>
          </div>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="cancel-btn" onClick={() => navigate("/UsersRoles")}
          >
            Cancel
          </button>

          <button
            type="submit"
            form="userForm"
            className="invite-btn"
          >
            Send Invite
          </button>
        </div>
      </div>

      {/* FORM */}

      <form
        id="userForm"
        onSubmit={handleSubmit(onSubmit)}
        className="form-wrapper"
      >
        {fields.map((field, index) => (
          <div
            className="user-row"
            key={field.id}
          >
            {/* ROLE */}

            <div className="field-group">
              <label>Role</label>

              <select
                {...register(
                  `users.${index}.role`,
                  {
                    required:
                      "Role is required",
                  }
                )}
              >
                <option value="">
                  Select
                </option>

                <option value="Admin">
                  Admin
                </option>

                <option value="Editor">
                  Editor
                </option>

                <option value="Viewer">
                  Viewer
                </option>
              </select>

              {errors.users?.[index]?.role && (
                <span className="error-text">
                  {
                    errors.users[index]
                      .role.message
                  }
                </span>
              )}
            </div>

            {/* FIRST NAME */}

            <div className="field-group">
              <label>First Name</label>

              <input
                type="text"
                placeholder="Enter Text"
                {...register(
                  `users.${index}.firstName`,
                  {
                    required:
                      "First Name is required",
                  }
                )}
              />

              {errors.users?.[index]
                ?.firstName && (
                <span className="error-text">
                  {
                    errors.users[index]
                      .firstName.message
                  }
                </span>
              )}
            </div>

            {/* LAST NAME */}

            <div className="field-group">
              <label>Last Name</label>

              <input
                type="text"
                placeholder="Enter Text"
                {...register(
                  `users.${index}.lastName`,
                  {
                    required:
                      "Last Name is required",
                  }
                )}
              />

              {errors.users?.[index]
                ?.lastName && (
                <span className="error-text">
                  {
                    errors.users[index]
                      .lastName.message
                  }
                </span>
              )}
            </div>

            {/* EMAIL */}

            <div className="field-group">
              <label>Email ID</label>

              <input
                type="email"
                placeholder="Enter Email"
                {...register(
                  `users.${index}.email`,
                  {
                    required:
                      "Email is required",

                    pattern: {
                      value:
                        /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,

                      message:
                        "Invalid email address",
                    },
                  }
                )}
              />

              {errors.users?.[index]
                ?.email && (
                <span className="error-text">
                  {
                    errors.users[index]
                      .email.message
                  }
                </span>
              )}
            </div>

            {/* GROUP */}

            <div className="field-group">
              <label>
                Group
                <span>(Optional)</span>
              </label>

              <select
                {...register(
                  `users.${index}.group`
                )}
              >
                <option value="">
                  Select
                </option>

                <option value="Team A">
                  Team A
                </option>

                <option value="Team B">
                  Team B
                </option>
              </select>
            </div>

            {/* DELETE */}

            {fields.length > 1 && (
              <button
                type="button"
                className="delete-btn"
                onClick={() =>
                  remove(index)
                }
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>
        ))}

        {/* ADD USER */}

        <button
          type="button"
          className="add-user-btn"
          onClick={() =>
            append({
              role: "",
              firstName: "",
              lastName: "",
              email: "",
              group: "",
            })
          }
        >
          <Plus size={16} />
          Add User
        </button>
      </form>

      {/* SENDING INVITE POPUP */}
      {isSending && (
        <div className="popup-overlay">
          <div className="popup-modal">
            <div className="popup-plane-icon">
              <svg
                width="133"
                height="71"
                viewBox="0 0 133 71"
              >
                <path d="M3 69.5L51.5 42" stroke="black" strokeOpacity="0.2" strokeWidth="3"/>
                <path d="M11 47.5L48.5 27" stroke="black" strokeOpacity="0.2" strokeWidth="3"/>
                <path d="M44 62L75 44" stroke="black" strokeOpacity="0.2" strokeWidth="3"/>
                <path d="M58.5 41L53 21L133 0L58.5 41Z" fill="#0B5EB1"/>
                <path d="M65.5 28L58.5 41L133 0L65.5 28Z" fill="#0D76DE"/>
                <path d="M53 21L36 11.5L133 0L53 21Z" fill="#6EADEB"/>
                <path d="M96 43.5L65.5 28L133 0L96 43.5Z" fill="#6EADEB"/>
              </svg>
            </div>
            <p className="popup-text">Sending Invite...</p>
          </div>
        </div>
      )}
    </div>
  );
}