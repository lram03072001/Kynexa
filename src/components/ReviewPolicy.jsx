import React, { useMemo, useState } from "react";

import "./ReviewPolicy.css";

export default function ReviewPolicy({ policyData }) {
  const [activeTab, setActiveTab] = useState("compact");

  const {
    policyName,
    type,
    priority,
    effect,
    description,
    subjects,
    resources,
    conditions,
  } = policyData;

  const warnings = useMemo(() => {
    const list = [];

    if (conditions?.length === 0) {
      list.push(
        "This policy has no conditions or field restrictions, making it overly permissive."
      );
    }

    if (subjects?.users?.length === 0) {
      list.push("No users selected. Policy may apply globally.");
    }

    return list;
  }, [conditions, subjects]);

  const testCases = [
    {
      id: 1,
      user: "admin@company.com",
      resource: "metadata: Users",
      result: "Allow",
    },
    {
      id: 2,
      user: "admin@company.com",
      resource: "sensitive: Financial",
      result: "Deny",
    },
    {
      id: 3,
      user: "admin@company.com",
      resource: "metadata: Users",
      result: "Allow",
    },
  ];

  return (
    <div className="review-page">
      {/* LEFT */}
      <div className="review-left-card">
        <div className="review-inner">
          {/* Header */}
          <div className="policy-header1">
            <div>
              <h2>{policyName || "Finance Team Data Access"}</h2>

              <div className="policy-meta">
                <span>
                  <strong>Type:</strong> {type || "ABAC"}
                </span>

                <span>
                  <strong>Priority:</strong> {priority || 700}
                </span>

                <span
                  className={`effect-badge ${
                    (effect || "Allow").toLowerCase() === "deny"
                      ? "deny"
                      : "allow"
                  }`}
                >
                  {effect || "Allow"}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="section">
            <h4>Description:</h4>
            <p>
              {description ||
                "Restricts access to financial data to authorised Finance team members during business hours."}
            </p>
          </div>

          <div className="divider">
            {/* Tabs */}
            <div className="tabs">
              <button
                className={`tab ${
                  activeTab === "compact" ? "active" : ""
                }`}
                onClick={() => setActiveTab("compact")}
              >
                Compact
              </button>

              <button
                className={`tab ${
                  activeTab === "json" ? "active" : ""
                }`}
                onClick={() => setActiveTab("json")}
              >
                JSON
              </button>
            </div>

            {/* COMPACT VIEW */}
            {activeTab === "compact" && (
              <>
                {/* Subjects */}
                <div className="section">
                  <h4>Subjects:</h4>

                  {/* Users */}
                  <div className="box-section">
                    <div className="box-title">User</div>

                    <div className="tag-wrapper">
                      {subjects?.users?.map((user, index) => (
                        <div className="tag" key={index}>
                          👤 {user}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Groups */}
                  <div className="box-section">
                    <div className="box-title">User Groups</div>

                    <div className="tag-wrapper">
                      {subjects?.groups?.map((group, index) => (
                        <div className="tag" key={index}>
                          {group}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Resources */}
                <div className="section">
                  <h4>Resources:</h4>

                  <div className="box-section">
                    <div className="box-title">Document</div>

                    <div className="tag-wrapper">
                      {resources?.map((resource, index) => (
                        <div className="tag" key={index}>
                          {resource}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Conditions */}
                <div className="section">
                  <h4>Conditions:</h4>

                  <div className="conditions-list">
                    {conditions?.map((condition, index) => (
                      <div key={condition.id}>
                        {index !== 0 && (
                          <div className="logic-chip">
                            {condition.logic.toLowerCase()}
                          </div>
                        )}

                        <div className="condition-chip-row">
                          <span className="condition-chip gray">
                            {condition.field}
                          </span>

                          <span className="condition-text-blue">
                            {condition.operator.toLowerCase()}
                          </span>

                          <span className="condition-chip">
                            {condition.value}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* JSON VIEW */}
            {activeTab === "json" && (
              <div className="json-view">
                <pre>
                  {JSON.stringify(policyData, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="review-right">
        {/* Warnings */}
        <div className="warning-card">
          <h3>⚠️ Policy Configuration Warnings</h3>

          {warnings.map((warning, index) => (
            <div className="warning-box" key={index}>
              <p>{warning}</p>
              <span>Take Action</span>
            </div>
          ))}
        </div>

        {/* Simulation */}
        <div className="simulation-card">
          <div className="simulation-header">
            <div>
              <h3>Simulate Policy Behaviour</h3>

              <p>
                Click “Test All Cases” to automatically evaluate all
                test scenarios
              </p>
            </div>

            <button className="test-btn">
              ▶ Test All Cases
            </button>
          </div>

          {/* Test Cases */}
          <div className="test-case-wrapper">
            {testCases.map((test) => (
              <div className="test-card" key={test.id}>
                <div>
                  <h5>Test Case {test.id}</h5>

                  <div className="test-flow">
                    <span>{test.user}</span>
                    <span>→</span>
                    <span>{test.resource}</span>
                  </div>
                </div>

                <div
                  className={`result-badge ${
                    test.result === "Allow"
                      ? "allow"
                      : "deny"
                  }`}
                >
                  Should {test.result}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}