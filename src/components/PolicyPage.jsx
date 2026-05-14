// pages/CreatePolicyPage.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Theme, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import Chip from '@mui/material/Chip';
import "./PolicyPage.css";
import Slider from '@mui/material/Slider';
import { ArrowLeft, CheckCircle } from "lucide-react";
import PolicyCondition from "./PolicyCondition";
import ReviewPolicy from "./ReviewPolicy";

  const policyData = {
  policyName: "Finance Team Data Access",

  type: "ABAC",

  priority: 700,

  effect: "Deny",

  description:
    "Restricts access to financial data to authorised Finance team members during business hours.",

  subjects: {
    users: [
      "vignesh.m@email.com",
      "mithun.p@email.com",
      "vimal.r@email.com",
    ],

    groups: [
      "Group 1",
      "Group 2",
    ],
  },

  resources: [
    "developer_details.pdf",
    "manager_info.doc",
    "finance_report.xlsx",
    "salary_sheet.csv",
  ],

  conditions: [
    {
      id: 1,
      field: "Owner",
      operator: "Equals",
      value: "vignesh.m@email.com",
      logic: "AND",
    },

    {
      id: 2,
      field: "Sensitivity",
      operator: "Not Equals",
      value: "Public",
      logic: "AND",
    },

    {
      id: 3,
      field: "Department",
      operator: "Equals",
      value: "Finance",
      logic: "OR",
    },
  ],

  simulationCases: [
    {
      id: 1,
      user: "admin@company.com",
      resource: "metadata: Users",
      result: "Allow",
    },

    {
      id: 2,
      user: "manager@company.com",
      resource: "sensitive: Financial",
      result: "Deny",
    },

    {
      id: 3,
      user: "financelead@company.com",
      resource: "finance_report.xlsx",
      result: "Allow",
    },
  ],

  warnings: [
    {
      id: 1,
      message:
        "This policy has no conditions or field restrictions, making it overly permissive.",
    },

    {
      id: 2,
      message:
        "This policy uses wildcards for subjects and resources without conditions.",
    },
  ],
};

   const names = [
  'Oliver Hansen',
  'Van Henry',
  'April Tucker',
  'Ralph Hubbard',
  'Omar Alexander',
  'Carlos Abbott',
  'Miriam Wagner',
  'Bradley Wilkerson',
  'Virginia Andrews',
  'Kelly Snyder',
];

const roles = [
  'HR Manager',
  'System Administrator',
  'Software Engineer',
  'Data Analyst',
  'DevOps Engineer',
];

const email = [
  'Oliver Hansen@gmail.com',
  'Van Henry@gmail.com',
  'April Tucker@gmail.com',
  'Ralph Hubbard@gmail.com',
  'Omar Alexander@gmail.com',
  'Carlos Abbott@gmail.com',
  'Miriam Wagner@gmail.com',
  'Bradley Wilkerson@gmail.com',
  'Virginia Andrews@gmail.com',
  'Kelly Snyder@gmail.com',
];
const groups = [
  'Group1',
  'Group2',    
]
const MenuProps = {
  slotProps: {
    paper: {
      style: {
        Height: 44,
        // width: 250,
      },
    },
  },
};
//export default function MultipleSelectChip() {
  
  

export default function CreatePolicyPage() {
    const navigate = useNavigate();

    /* =========================
        STATE
    ========================= */

    const [policyName, setPolicyName] =
        useState("");

    const [description, setDescription] =
        useState("");

    const [policyType, setPolicyType] =
        useState("");

    const [effect, setEffect] =
        useState("");

    const [priority, setPriority] =
        useState(0);

    const [subjectType, setSubjectType] = useState("User");
    const [subjectTypeOpen, setSubjectTypeOpen] = useState(false);

    const subjectTypeOptions = [
        { value: "User", label: "User", icon: "/image/Group.svg" },
        { value: "Group", label: "Group", icon: "/image/user-group.svg" },
        { value: "Role", label: "Role", icon: "/image/id-card-role.svg" },
    ];

    const selectedSubjectTypeOption = subjectTypeOptions.find(
        (option) => option.value === subjectType
    ) || subjectTypeOptions[0];

    const handleSubjectTypeSelect = (option) => {
        setSubjectType(option.value);
        setSubjectTypeOpen(false);
        // option.value !== "User" && setpersonName([]);
        option.value !== "User" && setPersonEmail([]);
        option.value !== "Role" && setPersonRoles([]);
        option.value !== "Group" && setPersonGroups([]);
    };

    const [resourceTypeOpen, setResourceTypeOpen] =
    useState(false);

const resourceTypeOptions = [
    {
        value: "Document",
        label: "Document",
        icon: "/image/Doc.svg",
    },

    {
        value: "Metadata",
        label: "Metadata",
        icon: "/image/Metadata.svg",
    },
];

    const subjectIdLabel =subjectType === "Role" ? "Roles" : "Subject";
   
    const theme = useTheme();
    const [personName, setPersonName] =  useState([]);
    const [personEmail, setPersonEmail] =  useState([]);
    const [personRoles, setPersonRoles] =  useState([]);
    const [personGroups, setPersonGroups] =  useState([]);
    const [resourceType, setResourceType] = useState("Document");
    const [selectedResources, setSelectedResources] = useState([]);
    
    const selectedResourceTypeOption =
        resourceTypeOptions.find(
            (option) =>
                option.value === resourceType
        ) || resourceTypeOptions[0];
    
    const documents = [
      'developer_details.pdf',
      'manager_info.doc',
      'finance_report.xlsx',
      'salary_sheet.csv',
      'project_plan.docx',
    ];
    
    const metadata = [
      'User_Profile',
      'Department_Info',
      'Access_Logs',
      'Resource_Catalog',
      'Policy_Rules',
    ];
    const handleChange = (event: SelectChangeEvent<typeof personName>) => {
        const {
        target: { value },
        } = event;
        setPersonName(
        // On autofill we get a stringified value.
        typeof value === 'string' ? value.split(',') : value,
        );
    };
    const handleChangeEmail = (event: SelectChangeEvent<typeof personEmail>) => {
    const {
      target: { value },
    } = event;
    setPersonEmail(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };
    const handleChangeRoles = (event: SelectChangeEvent<typeof personRoles>) => {
    const {
      target: { value },
    } = event;
    setPersonRoles(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };
  const handleChangeGroups = (event: SelectChangeEvent<typeof personGroups>) => {
    const {
      target: { value },
    } = event;
    setPersonGroups(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };
  const handleChangeResources = (event: SelectChangeEvent<typeof selectedResources>) => {
    const {
      target: { value },
    } = event;
    setSelectedResources(
      typeof value === 'string' ? value.split(',') : value,
    );
  };

    {/* =========================
    OPEN MODAL FUNCTION
========================= */}

const [showPopup, setShowPopup] =
    useState(false);

const [doNotPublish, setDoNotPublish] =
    useState(false);

const openModal = () => {
    setShowPopup(true);
};

const closeModal = () => {
    setShowPopup(false);
};

    /* =========================
        HANDLERS
    ========================= */
    
    const handleBack = () => {
        navigate("/");
    };
    const [currentStep, setCurrentStep] =
        useState(1);
    const marks = [
        {
            value: 0,
            label: 'Low Priority',
        },
        {
            value: 50,
        },
        {
            value: 100,
        },
        {
            value: 150,
        },
        {
            value: 200,
        },
        {
            value: 250,
        },
        {
            value: 300,
        },
        {
            value: 350,
        },
        {
            value: 400,
        },
        {
            value: 450,
        },
        {
            value: 500,
        },
        {
            value: 550,
        },
        {
            value: 600,
        },
        {
            value: 650,
        },
        {
            value: 700,
        },
        {
            value: 750,
        },
        {
            value: 800,
        },
        {
            value: 850,
        },
        {
            value: 900,
        },
        {
            value: 950,
        },
        {
            value: 1000,
            label: 'High Priority',
        },
    ];
    function valuetext(value) {
        return `${value}`;
    }

    return (<>
        <div className="stepper-page">
            {/* =========================
          HEADER
      ========================= */}

            <div className="stepper-header">
                <div>
                    <div className="back-title">
                        <ArrowLeft
                            size={18}
                            onClick={handleBack}
                            className="back-icon"
                        />

                        <h2 className="title">Create Policy</h2>
                    </div>

                    <p className="option-des">
                        Define access rules and control
                        how data is used across your
                        system.
                    </p>
                </div>
            </div>

            {/* =========================
          STEPPER
      ========================= */}

            <div className="stepper-wrapper">
                {/* STEP 1 */}

                <div
                    className={`step ${currentStep === 1
                        ? "active"
                        : ""
                        }`}
                >
                    <span>
            {currentStep > 1 ? (
                <CheckCircle size={16} />
            ) : (
                "1"
            )}
        </span>
                    Basic Information
                </div>

                <div className="step-arrow">{">"}</div>

                {/* STEP 2 */}
                <div
                    className={`step ${currentStep === 2
                        ? "active"
                        : ""
                        }`}
                >
                    <span>
            {currentStep > 2 ? (
                <CheckCircle size={16} />
            ) : (
                "2"
            )}
        </span>
                    Access Control
                </div>

                <div className="step-arrow">{">"}</div>

                {/* STEP 3 */}
                <div
                    className={`step ${currentStep === 3
                        ? "active"
                        : ""
                        }`}
                >
                    <span>
            {currentStep > 3 ? (
                <CheckCircle size={16} />
            ) : (
                "3"
            )}
        </span>
                    Conditions
                </div>

                <div className="step-arrow">{">"}</div>

                {/* STEP 4 */}

                <div
                    className={`step ${currentStep >= 4
                        ? "active"
                        : ""
                        }`}
                >
                    <span>4</span>
                    Review
                </div>
            </div>

            {/* =========================
          FORM
      ========================= */}

            <div className="form-container">
                <div className="form-card" className={currentStep > 2 ? "w-80 form-card" : "form-card"}>
                    {currentStep === 1 && (
                        <>
                        <h3 className="main-head">Policy Details</h3>

                    {/* POLICY NAME */}

                    <div className="form-group">
                        <label className="sub-head">Policy Name</label>

                        <input
                            type="text"
                            placeholder="Enter policy name"
                            value={policyName}
                            onChange={(e) =>
                                setPolicyName(
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    {/* DESCRIPTION */}

                    <div className="form-group">
                        <label className="sub-head">
                            Description (Optional)
                        </label>

                        <textarea
                            placeholder="Describe what the policy controls"
                            value={description}
                            onChange={(e) =>
                                setDescription(
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    {/* SECTION TITLE */}

                    <div className="main-head">
                        Policy Configuration
                    </div>


                    {/* POLICY TYPE */}


                    <div className="form-group">
                        <label className="Header">Policy Type</label>

                        {/* ABAC */}

                        <div
                            className={`selection-card ${policyType === "ABAC"
                                ? "active"
                                : ""
                                }`}
                            onClick={() =>
                                setPolicyType("ABAC")
                            }
                        >
                            {/* CONTENT */}
                            <div className="selection-content">
                                <h4 className="option">
                                    Attribute Based Access Control
                                    (ABAC)
                                </h4>

                                <p className="option-des">
                                    Control access based on
                                    attributes.
                                </p>
                            </div>

                            {/* RADIO */}
                            <div
                                className={`radio-circle ${policyType === "ABAC"
                                    ? "selected"
                                    : ""
                                    }`}
                            >
                                {policyType === "ABAC" && (
                                    <div className="radio-dot" />
                                )}
                            </div>
                        </div>

                        {/* FGAC */}

                        <div
                            className={`selection-card ${policyType === "FGAC"
                                ? "active"
                                : ""
                                }`}
                            onClick={() =>
                                setPolicyType("FGAC")
                            }
                        >
                            {/* CONTENT */}
                            <div className="selection-content">
                                <h4 className="option">
                                    Fine-Grained Access Control
                                    (FGAC)
                                </h4>

                                <p className="option-des">
                                    Control access to specific
                                    fields.
                                </p>
                            </div>

                            {/* RADIO */}
                            <div
                                className={`radio-circle ${policyType === "FGAC"
                                    ? "selected"
                                    : ""
                                    }`}
                            >
                                {policyType === "FGAC" && (
                                    <div className="radio-dot" />
                                )}
                            </div>
                        </div>
                    </div>

                    {/* EFFECT */}

                    <div className="form-group">
                        <label className="Header">Effect</label>

                        <div className="effect-row">
                            {/* ALLOW */}

                            <div
                                className={`effect-card ${effect === "ALLOW"
                                    ? "active"
                                    : ""
                                    }`}
                                onClick={() =>
                                    setEffect("ALLOW")
                                }
                            >
                                <div className="effect-left">
                                    {/* CONTENT */}
                                    <div className="effect-content">
                                        <h4 className="option"><span className="green-dot"></span>Allow</h4>

                                        <p className="option-des">
                                            Grants access to the selected
                                            resources.
                                        </p>
                                    </div>

                                    {/* RADIO */}
                                    <div
                                        className={`radio-circle ${effect === "ALLOW"
                                            ? "selected"
                                            : ""
                                            }`}
                                    >
                                        {effect === "ALLOW" && (
                                            <div className="radio-dot" />
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* DENY */}

                            <div
                                className={`effect-card ${effect === "DENY"
                                    ? "active"
                                    : ""
                                    }`}
                                onClick={() =>
                                    setEffect("DENY")
                                }
                            >
                                <div className="effect-left">
                                    {/* CONTENT */}
                                    <div className="effect-content">
                                        <h4 className="option"><span className="Orange-dot"></span>Deny</h4>

                                        <p className="option-des">
                                            Restricts access to the selected
                                            resources.
                                        </p>
                                    </div>

                                    {/* RADIO */}
                                    <div
                                        className={`radio-circle ${effect === "DENY"
                                            ? "selected"
                                            : ""
                                            }`}
                                    >
                                        {effect === "DENY" && (
                                            <div className="radio-dot" />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* PRIORITY */}

                    <div className="form-group">
                        <label className="Header">
                            Priority
                        </label>
                        <span className="option-des">This determines which policy is evaluated first when multiple policies are applied to the same resource</span>

                        <div className="priority-wrapper">
                            {/* SLIDER */}

                            <div className="slider-container">
                                <Slider
                                    defaultValue={0}
                                    onChange={(e, newValue) => setPriority(newValue)}
                                    getAriaValueText={valuetext}
                                    valueLabelDisplay="auto"
                                    shiftStep={50}
                                    step={50}
                                    marks={marks}
                                    min={0}
                                    max={1000}

                                />
                            </div>

                            {/* VALUE BOX */}

                            <div className="priority-value-box">
                                {valuetext(priority)}
                            </div>
                        </div>
                    </div>
                    </>
                    )}
                    {currentStep === 2 && (
            <>
                {/* SUBJECTS */}

                <div className="access-section">
                    <div className="section-header">
                        <img src="./image/user.svg"
                            size={16}
                            className="section-icon"
                        />

                        <div>
                            <h3 className="main-head-con">
                                Subjects
                            </h3>

                            <p className="main-head-con-des">
                                Define users that can
                                access resources
                            </p>
                        </div>
                    </div>

                    <div className="access-box">
                        <div className="access-grid">
                            {/* TYPE */}

                            <div className="form-group">
                                <label className="sub-head">
                                    Type
                                </label>

                                <div
                                    className="custom-select"
                                >
                                    <button
                                        type="button"
                                        className="select-trigger"
                                        onClick={() =>
                                            setSubjectTypeOpen(
                                                !subjectTypeOpen
                                            )
                                        }
                                    >
                                        <span className="select-value">
                                            {selectedSubjectTypeOption && (
                                                <img
                                                    src={selectedSubjectTypeOption.icon}
                                                    alt={selectedSubjectTypeOption.label}
                                                    className="select-icon"
                                                />
                                            )}
                                            {subjectType}
                                        </span>
                                        <span
                                            className={`select-arrow ${subjectTypeOpen ?
                                                "open"
                                                : ""
                                            }`}
                                        >
                                            ▾
                                        </span>
                                    </button>

                                    {subjectTypeOpen && (
                                        <ul className="select-options">
                                            {subjectTypeOptions.map(
                                                (option) => (
                                                    <li
                                                        key={option.value}
                                                        className="select-option"
                                                        onClick={() =>
                                                            handleSubjectTypeSelect(
                                                                option
                                                            )
                                                        }
                                                    >
                                                        <img
                                                            src={option.icon}
                                                            alt={option.label}
                                                            className="option-icon"
                                                        />
                                                        {option.label}
                                                    </li>
                                                )
                                            )}
                                        </ul>
                                    )}
                                </div>
                            </div>

                            {/* EMAIL */}

                            <div className="form-group">
                                <label className="sub-head">
                                   {subjectIdLabel}
                                </label>
                                {subjectType === "Role" ? (
                                    <div>
                                        <FormControl sx={{ m: 1, width: 300 }}>
                                            <Select
                                                id="demo-multiple-chip"
                                                multiple
                                                value={personRoles}
                                                onChange={handleChangeRoles}
                                                renderValue={(selected) => (
                                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.2 }}>
                                                        {selected.map((value) => (
                                                            <Chip
                                                                key={value}
                                                                label={value}
                                                                onDelete={() => {
                                                                    setPersonRoles(personRoles.filter((v) => v !== value));
                                                                }}
                                                                onMouseDown={(e) => {
                                                                    e.stopPropagation();
                                                                }}
                                                            />
                                                        ))}
                                                    </Box>
                                                )}
                                                MenuProps={MenuProps}
                                            >
                                                {roles.map((name) => (
                                                    <MenuItem
                                                        key={name}
                                                        value={name}
                                                    >
                                                        {name}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </div>
                                ) : subjectType === "Group" ? (
                                    <div>
                                        <FormControl sx={{ m: 1, width: 300 }}>
                                            <Select
                                                id="demo-multiple-chip"
                                                multiple
                                                value={personGroups}
                                                onChange={handleChangeGroups}
                                                renderValue={(selected) => (
                                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.2 }}>
                                                        {selected.map((value) => (
                                                            <Chip
                                                                key={value}
                                                                label={value}
                                                                onDelete={() => {
                                                                    setPersonGroups(personGroups.filter((v) => v !== value));
                                                                }}
                                                                onMouseDown={(e) => {
                                                                    e.stopPropagation();
                                                                }}
                                                            />
                                                        ))}
                                                    </Box>
                                                )}
                                                MenuProps={MenuProps}
                                            >
                                                {groups.map((name) => (
                                                    <MenuItem
                                                        key={name}
                                                        value={name}
                                                    >
                                                        {name}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </div>
                                ) : (
                                    <div>
                                        <FormControl sx={{ m: 1, width: 300 }}>
                                            <Select
                                                id="demo-multiple-chip"
                                                multiple
                                                value={personEmail}
                                                onChange={handleChangeEmail}
                                                renderValue={(selected) => (
                                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.2 }}>
                                                        {selected.map((value) => (
                                                            <Chip
                                                                key={value}
                                                                label={value}
                                                                onDelete={() => {
                                                                    setPersonEmail(personEmail.filter((v) => v !== value));
                                                                }}
                                                                onMouseDown={(e) => {
                                                                    e.stopPropagation();
                                                                }}
                                                            />
                                                        ))}
                                                    </Box>
                                                )}
                                                MenuProps={MenuProps}
                                            >
                                                {email.map((name) => (
                                                    <MenuItem
                                                        key={name}
                                                        value={name}
                                                    >
                                                        {name}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* RESOURCES */}

                <div className="access-section">
                    <div className="section-header">
                        <img src="./image/file.svg"
                            size={16}
                            className="section-icon"
                        />

                        <div>
                            <h3 className="main-head-con">
                                Resources
                            </h3>

                            <p className="main-head-con-des">
                                Specify the data or
                                resources being accessed
                            </p>
                        </div>
                    </div>

                    <div className="access-box">
                        <div className="access-grid">
                            {/* RESOURCE TYPE */}

                            <div className="form-group">
    <label className="sub-head">
        Type
    </label>

    <div className="custom-select">
        <button
            type="button"
            className="select-trigger"
            onClick={() =>
                setResourceTypeOpen(
                    !resourceTypeOpen
                )
            }
        >
            <span className="select-value">
                {selectedResourceTypeOption && (
                    <img
                        src={selectedResourceTypeOption.icon}
                        alt={selectedResourceTypeOption.label}
                        className="select-icon"
                    />
                )}

                {resourceType}
            </span>

            <span
                className={`select-arrow ${
                    resourceTypeOpen
                        ? "open"
                        : ""
                }`}
            >
                ▾
            </span>
        </button>

        {resourceTypeOpen && (
            <ul className="select-options">
                {resourceTypeOptions.map(
                    (option) => (
                        <li
                            key={option.value}
                            className="select-option"
                            onClick={() => {
    setResourceType(option.value);

    setSelectedResources([]);

    setResourceTypeOpen(false);
}}
                        >
                            <img
                                src={option.icon}
                                alt={option.label}
                                className="option-icon"
                            />

                            {option.label}
                        </li>
                    )
                )}
            </ul>
        )}
    </div>
</div>

                            {/* VALUE */}

                            <div className="form-group">
                                <label className="sub-head">
                                    Value
                                </label>

                                <FormControl sx={{ m: 1, width: 300 }}>
                                    <Select
                                        id="resource-multiple-chip"
                                        multiple
                                        value={selectedResources}
                                        onChange={handleChangeResources}
                                        renderValue={(selected) => (
                                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.2 }}>
                                                {selected.map((value) => (
                                                    <Chip
                                                        key={value}
                                                        label={value}
                                                        className={`resource-chip ${resourceType.toLowerCase()}`}
                                                        onDelete={() => {
                                                            setSelectedResources(selectedResources.filter((v) => v !== value));
                                                        }}
                                                        onMouseDown={(e) => {
                                                            e.stopPropagation();
                                                        }}
                                                    />
                                                ))}
                                            </Box>
                                        )}
                                        MenuProps={MenuProps}
                                    >
                                        {(resourceType === "Document" ? documents : metadata).map((name) => (
                                            <MenuItem
                                                key={name}
                                                value={name}
                                            >
                                                {name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        )}
        {currentStep === 3 && (
            <PolicyCondition
                // conditions={conditions}
                // setConditions={setConditions}
            />
         )}
         {currentStep === 4 && (
            <ReviewPolicy
                policyName={policyName}
                description={description}
                policyData={policyData}
            />
         )}
                </div>
            </div>
            

            {/* =========================
          FOOTER
      ========================= */}

            <div className="stepper-footer">
                {/* PREVIOUS / CANCEL */}

                <button
                    className="cancel-btn"
                    onClick={() => {
                        if (currentStep > 1) {
                            setCurrentStep(
                                currentStep - 1
                            );
                        } else {
                            handleBack();
                        }
                    }}
                >
                    {currentStep === 1
                        ? "Cancel"
                        : "Previous"}
                </button>

                {/* NEXT / SUBMIT */}

                <button
    className="next-btn"
    onClick={() => {
        if (currentStep < 4) {
            setCurrentStep(
                currentStep + 1
            );
        } else {
            openModal();
        }
    }}
>
    {currentStep === 4
        ? "Finish"
        : "Next"}
</button>
            </div>
        </div>
        {showPopup && (
    <div className="modal-overlay">
        <div className="confirm-modal">
            <h2>
                Confirm Policy Creation
            </h2>

            <p className="modal-description">
                This policy will be created
                and published, and its rules
                will begin controlling access
                to the specified resources.
            </p>

            {/* CHECKBOX */}

            <div className="publish-box">
                <label className="publish-label">
                    <input
                        type="checkbox"
                        checked={doNotPublish}
                        onChange={(e) =>
                            setDoNotPublish(
                                e.target.checked
                            )
                        }
                    />

                    <div>
                        <div className="publish-title">
                            Do not publish
                        </div>

                        <div className="publish-subtitle">
                            The policy will be
                            saved but will not
                            be applied to any
                            resources yet.
                        </div>
                    </div>
                </label>
            </div>

            {/* FOOTER BUTTONS */}

            <div className="modal-footer">
                <button
                    className="modal-cancel-btn"
                    onClick={closeModal}
                >
                    Cancel
                </button>

                <button
                    className="modal-create-btn"
                    onClick={() => {
                        console.log(
                            "Create Policy"
                        );

                        closeModal();
                    }}
                >
                    Create & Publish
                </button>
            </div>
        </div>
    </div>
)}</>
    );
}