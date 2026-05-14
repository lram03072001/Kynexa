
import React, { useState } from "react";
import {
  Trash2,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";

import "./PolicyCondition.css";

const fieldOptions = [
  "Owner",
  "Sensitivity",
  "Department",
  "Country",
  "Category",
];

const operatorOptions = [
  "Equals",
  "Not Equals",
  "Contains",
  "Greater Than",
  "Less Than",
];

const logicOptions = ["AND", "OR"];

export default function PolicyCondition() {
  const [formData, setFormData] = useState({
    conditions: [
      {
        id: 1,
        field: "Owner",
        operator: "Equals",
        value: "vignesh.m@email.com",
        logic: "AND",
      },
    ],
  });

  const handleConditionChange = (id, key, value) => {
    setFormData((prev) => ({
      ...prev,
      conditions: prev.conditions.map((condition) =>
        condition.id === id
          ? { ...condition, [key]: value }
          : condition
      ),
    }));
  };

  const addCondition = () => {
    if (formData.conditions.length >= 5) return;

    const newCondition = {
      id: Date.now(),
      field: "",
      operator: "",
      value: "",
      logic: "AND",
    };

    setFormData((prev) => ({
      ...prev,
      conditions: [...prev.conditions, newCondition],
    }));
  };

  const removeCondition = (id) => {
    setFormData((prev) => ({
      ...prev,
      conditions: prev.conditions.filter(
        (condition) => condition.id !== id
      ),
    }));
  };

  const handleSubmit = () => {
    console.log("Final Form Data:", formData);
  };

  return (
    <div className="page-container1">
       {/* Card */}
      <div className="conditions-card1">
        <div className="conditions-inner">
          <h2>Conditions</h2>

          <p className="condition-text">
            Define conditions when the policy should be applied
          </p>

          {/* Header */}
          <div className="table-header">
            <span>Field</span>
            <span>Operator</span>
            <span>Value</span>
          </div>

          {/* Conditions */}
          <div className="conditions-wrapper">
            {formData.conditions.map((condition, index) => (
              <div key={condition.id}>
                {/* Logic */}
                {index !== 0 && (
                  <div className="logic-container">
                    <select
                      value={condition.logic}
                      onChange={(e) =>
                        handleConditionChange(
                          condition.id,
                          "logic",
                          e.target.value
                        )
                      }
                      className="logic-select"
                    >
                      {logicOptions.map((logic) => (
                        <option key={logic} value={logic}>
                          {logic}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="condition-row">
                  {/* Field */}
                  <div className="select-wrapper">
                    <select
                      value={condition.field}
                      onChange={(e) =>
                        handleConditionChange(
                          condition.id,
                          "field",
                          e.target.value
                        )
                      }
                      className="input-field"
                    >
                      <option value="">Select Field</option>

                      {fieldOptions.map((field) => (
                        <option key={field} value={field}>
                          {field}
                        </option>
                      ))}
                    </select>

                    <ChevronDown className="dropdown-icon" size={18} />
                  </div>

                  {/* Operator */}
                  <div className="select-wrapper">
                    <select
                      value={condition.operator}
                      onChange={(e) =>
                        handleConditionChange(
                          condition.id,
                          "operator",
                          e.target.value
                        )
                      }
                      className="input-field"
                    >
                      <option value="">Select Operator</option>

                      {operatorOptions.map((operator) => (
                        <option key={operator} value={operator}>
                          {operator}
                        </option>
                      ))}
                    </select>

                    <ChevronDown className="dropdown-icon" size={18} />
                  </div>

                  {/* Value */}
                  <input
                    type="text"
                    placeholder="Enter Value"
                    value={condition.value}
                    onChange={(e) =>
                      handleConditionChange(
                        condition.id,
                        "value",
                        e.target.value
                      )
                    }
                    className="input-field"
                  />

                  {/* Delete */}
                  <button
                    className="delete-btn"
                    onClick={() => removeCondition(condition.id)}
                    disabled={formData.conditions.length === 1}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add */}
          <button
            className="add-btn"
            onClick={addCondition}
            disabled={formData.conditions.length >= 5}
          >
            + Add Condition
          </button>

          <p className="limit-text">
            Maximum of 5 conditions allowed
          </p>

          
        </div>
      </div>

    </div>
  );
}
