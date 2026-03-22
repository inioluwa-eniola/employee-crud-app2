import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { IoArrowBackOutline } from "react-icons/io5";
import { getEmployee, updateEmployee } from "../services/employee";

const EmployeeAdditionPage = () => {
  const [employee, setEmployee] = useState({
    basic_information: {
      image_url: "",
      name: "",
      email: "",
      role: "",
      status: "active",
      gender: "male",
      phone_number: "",
    },
    personal_information: {
      age: "",
      nationality: "",
      home_address: {
        address: "",
        city: "",
        state: "",
        postal_code: "",
        country: "",
      },
      degrees: ["", "", ""],
      hard_skills: [],
      soft_skills: [],
      level_of_education: "",
    },
    job_information: {
      type_of_hire: "office",
      salary: "",
      achievements: [],
      contributions: [],
    },
  });
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchEmployee = async () => {
      const employee = await getEmployee(id);
      setEmployee(employee);
    };
    fetchEmployee();
  }, []);

  useEffect(() => {
    console.log({ employee });
  }, [employee]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);
    console.log({ data });

    const payload = {
      basic_information: {
        image_url: data.image_url,
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email,
        phone_number: data.phone_number,
        role: data.role,
        status: data.status,
        gender: data.gender,
      },
      personal_information: {
        home_address: {
          address: data.address_line_1,
          address_line_2: data.address_line_2,
          city: data.city,
          postal_code: data.postal_code,
        },
        age: data.age,
        nationality: data.nationality,
        level_of_education: data.level_of_education,
        degrees: [data.first_degree, data.second_degree, data.third_degree],
        hard_skills: data.hard_skills.split(", "),
        soft_skills: data.soft_skills.split(", "),
      },
      job_information: {
        type_of_hire: data.type_of_hire,
        salary: data.salary,
        achievements: [
          {
            date: data.achievement1_date,
            detail: data.achievement1_detail,
          },
          {
            date: data.achievement2_date,
            detail: data.achievement2_detail,
          },
          {
            date: data.achievement3_date,
            detail: data.achievement3_detail,
          },
          {
            date: data.achievement4_date,
            detail: data.achievement4_detail,
          },
          {
            date: data.achievement5_date,
            detail: data.achievement5_detail,
          },
        ],
        contributions: [
          {
            date: data.contribution1_date,
            type: data.contribution1_type,
            description: data.contribution1_description,
          },
          {
            date: data.contribution2_date,
            type: data.contribution2_type,
            description: data.contribution1_description,
          },
          {
            date: data.contribution3_date,
            type: data.contribution3_type,
            description: data.contribution1_description,
          },
          {
            date: data.contribution4_date,
            type: data.contribution4_type,
            description: data.contribution1_description,
          },
          {
            date: data.contribution5_date,
            type: data.contribution5_type,
            description: data.contribution1_description,
          },
        ],
      },
    };
    const response = await updateEmployee(id, payload);
    console.log({ response });
  };

  return (
    employee && (
      <div className="page">
        <div
          className="employee-addition-back"
          onClick={() => navigate("/employees")}
        >
          <IoArrowBackOutline />
          <p>Back</p>
        </div>
        <form onSubmit={handleSubmit} className="employee-addition-form">
          <div className="basic-information-input">
            <span className="basic-information-title">Basic Information</span>
            <div className="input-section">
              <span>Image URL</span>
              <input
                className="employee-addition-image-url"
                id="image_url"
                type="text"
                name="image_url"
                value={employee.basic_information?.image_url}
                onChange={(event) => {
                  const { value } = event.target;
                  setEmployee((prev) => {
                    return {
                      ...prev,
                      basic_information: {
                        ...prev.basic_information,
                        image_url: value,
                      },
                    };
                  });
                }}
              />
            </div>
            <div className="input-section">
              <p>Name</p>
              <div className="employee-addition-name">
                <div className="employee-addition-first-name-container">
                  <input
                    type="text"
                    className="employee-addition-first-name"
                    id="first_name"
                    name="first_name"
                    value={employee.basic_information.first_name}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        return {
                          ...prev,
                          basic_information: {
                            ...prev.basic_information,
                            first_name: value,
                          },
                        };
                      });
                    }}
                  />
                  <label htmlFor="first-name">First</label>
                </div>
                <div className="employee-addition-last-name-container">
                  <input
                    type="text"
                    className="employee-addition-last-name"
                    id="last_name"
                    name="last_name"
                    value={employee.basic_information.last_name}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        return {
                          ...prev,
                          basic_information: {
                            ...prev.basic_information,
                            last_name: value,
                          },
                        };
                      });
                    }}
                  />
                  <label htmlFor="last-name">Last</label>
                </div>
              </div>
            </div>
            <div className="input-section">
              <div className="employee-addition-role-status-gender">
                <div className="employee-addition-role-container">
                  <input
                    type="text"
                    className="employee-addition-role"
                    id="role"
                    name="role"
                    value={employee.basic_information.role}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        return {
                          ...prev,
                          basic_information: {
                            ...prev.basic_information,
                            role: value,
                          },
                        };
                      });
                    }}
                  />
                  <label htmlFor="role">Role</label>
                </div>
                <div className="employee-addition-status-container">
                  <select
                    type="text"
                    className="employee-addition-status"
                    id="status"
                    name="status"
                    value={employee.basic_information.status}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        return {
                          ...prev,
                          basic_information: {
                            ...prev.basic_information,
                            status: value,
                          },
                        };
                      });
                    }}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="on_leave">On Leave</option>
                  </select>
                  <label htmlFor="status">Status</label>
                </div>
                <div className="employee-addition-gender-container">
                  <select
                    className="employee-addition-gender"
                    id="gender"
                    name="gender"
                    value={employee.basic_information.gender}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        return {
                          ...prev,
                          basic_information: {
                            ...prev.basic_information,
                            gender: value,
                          },
                        };
                      });
                    }}
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                  <label htmlFor="gender">Gender</label>
                </div>
              </div>
            </div>
            <div className="input-section">
              <div className="employee-addition-contact-container">
                <p>Contact</p>
                <div className="employee-addition-contact">
                  <div className="employee-addition-email-container">
                    <input
                      className="employee-addition-email"
                      id="email"
                      name="email"
                      value={employee.basic_information.email}
                      onChange={(event) => {
                        const { value } = event.target;
                        setEmployee((prev) => {
                          return {
                            ...prev,
                            basic_information: {
                              ...prev.basic_information,
                              email: value,
                            },
                          };
                        });
                      }}
                    />
                    <label htmlFor="email">Email</label>
                  </div>
                  <div className="employee-addition-phone-number-container">
                    <input
                      className="employee-addition-phone-number"
                      id="phone_number"
                      name="phone_number"
                      value={employee.basic_information.phone_number}
                      onChange={(event) => {
                        const { value } = event.target;
                        setEmployee((prev) => {
                          return {
                            ...prev,
                            basic_information: {
                              ...prev.basic_information,
                              phone_number: value,
                            },
                          };
                        });
                      }}
                    />
                    <label htmlFor="phone-number">Phone Number</label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="personal-information-input">
            <span className="personal-information-title">
              Personal Information
            </span>
            <div className="input-section">
              <p>Address</p>
              <div className="employee-addition-address-container">
                <div className="employee-addition-address-section">
                  <input
                    className="employee-addition-address"
                    id="address_line_1"
                    name="address_line_1"
                    value={employee.personal_information.home_address.address}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        return {
                          ...prev,
                          personal_information: {
                            ...prev.personal_information,
                            home_address: {
                              ...prev.personal_information.home_address,
                              address: value,
                            },
                          },
                        };
                      });
                    }}
                  />
                  <label htmlFor="address_line_1">Street Address</label>
                </div>

                <div className="employee-addition-address-section">
                  <input
                    className="employee-addition-address"
                    id="address_line_2"
                    name="address_line_2"
                    value={
                      employee.personal_information.home_address
                        ?.address_line_2 ?? null
                    }
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        return {
                          ...prev,
                          personal_information: {
                            ...prev.personal_information,
                            home_address: {
                              ...prev.personal_information.home_address,
                              address_line_2: value,
                            },
                          },
                        };
                      });
                    }}
                  />
                  <label htmlFor="address_line_2">Address Line 2</label>
                </div>

                <div className="employee-addition-address-minor">
                  <div className="employee-addition-address-minor-section">
                    <input
                      className="employee-addition-address"
                      id="city"
                      name="city"
                      value={employee.personal_information.home_address.city}
                      onChange={(event) => {
                        const { value } = event.target;
                        setEmployee((prev) => {
                          return {
                            ...prev,
                            personal_information: {
                              ...prev.personal_information,
                              home_address: {
                                ...prev.personal_information.home_address,
                                city: value,
                              },
                            },
                          };
                        });
                      }}
                    />
                    <label htmlFor="city">City</label>
                  </div>

                  <div className="employee-addition-address-minor-section">
                    <input
                      className="employee-addition-address"
                      id="state"
                      name="state"
                      value={employee.personal_information.home_address.state}
                      onChange={(event) => {
                        const { value } = event.target;
                        setEmployee((prev) => {
                          return {
                            ...prev,
                            personal_information: {
                              ...prev.personal_information,
                              home_address: {
                                ...prev.personal_information.home_address,
                                state: value,
                              },
                            },
                          };
                        });
                      }}
                    />
                    <label htmlFor="state">State/Province/Region</label>
                  </div>

                  <div className="employee-addition-address-minor-section">
                    <input
                      className="employee-addition-address"
                      id="postal_code"
                      name="postal_code"
                      value={
                        employee.personal_information.home_address.postal_code
                      }
                      onChange={(event) => {
                        const { value } = event.target;
                        setEmployee((prev) => {
                          return {
                            ...prev,
                            personal_information: {
                              ...prev.personal_information,
                              home_address: {
                                ...prev.personal_information.home_address,
                                postal_code: value,
                              },
                            },
                          };
                        });
                      }}
                    />
                    <label htmlFor="postal_code">ZIP/Postal Code</label>
                  </div>

                  <div className="employee-addition-address-minor-section">
                    <input
                      className="employee-addition-address"
                      id="country"
                      name="country"
                      value={employee.personal_information.home_address.country}
                      onChange={(event) => {
                        const { value } = event.target;
                        setEmployee((prev) => {
                          return {
                            ...prev,
                            personal_information: {
                              ...prev.personal_information,
                              home_address: {
                                ...prev.personal_information.home_address,
                                country: value,
                              },
                            },
                          };
                        });
                      }}
                    />
                    <label htmlFor="country">Country</label>
                  </div>
                </div>
              </div>
            </div>
            <div className="input-section">
              <div className="employee-addition-age-and-nationality">
                <div className="employee-addition-age-container">
                  <input
                    className="employee-addition-age"
                    id="age"
                    name="age"
                    type="number"
                    min={18}
                    max={70}
                    value={employee.personal_information.age}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        return {
                          ...prev,
                          personal_information: {
                            ...prev.personal_information,
                            age: value,
                          },
                        };
                      });
                    }}
                  />
                  <label htmlFor="age">Age</label>
                </div>
                <div className="employee-addition-nationality-container">
                  <input
                    className="employee-addition-nationality"
                    id="nationality"
                    name="nationality"
                    value={employee.personal_information.nationality}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        return {
                          ...prev,
                          personal_information: {
                            ...prev.personal_information,
                            nationality: value,
                          },
                        };
                      });
                    }}
                  />
                  <label htmlFor="nationality">Nationality</label>
                </div>
              </div>
            </div>
            <div className="input-section">
              <p>Education</p>
              <div className="employee-addition-degree-container">
                <div className="employee-addition-degree-section">
                  <input
                    className="employee-addition-degree"
                    id="first_degree"
                    name="first_degree"
                    value={employee.personal_information.degrees[0] ?? ""}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        const updatedDegrees = [
                          ...prev.personal_information.degrees,
                        ];
                        updatedDegrees[0] = value;
                        return {
                          ...prev,
                          personal_information: {
                            ...prev.personal_information,
                            degrees: updatedDegrees,
                          },
                        };
                      });
                    }}
                  />
                  <label htmlFor="first_degree">1st Degree</label>
                </div>

                <div className="employee-addition-degree-section">
                  <input
                    className="employee-addition-degree"
                    id="second_degree"
                    name="second_degree"
                    value={employee.personal_information.degrees[1] ?? ""}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        const updatedDegrees = [
                          ...prev.personal_information.degrees,
                        ];
                        updatedDegrees[1] = value;
                        return {
                          ...prev,
                          personal_information: {
                            ...prev.personal_information,
                            degrees: updatedDegrees,
                          },
                        };
                      });
                    }}
                  />
                  <label htmlFor="second_degree">2nd Degree</label>
                </div>

                <div className="employee-addition-degree-section">
                  <input
                    className="employee-addition-degree"
                    id="third_degree"
                    name="third_degree"
                    value={employee.personal_information.degrees[2] ?? ""}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        const updatedDegrees = [
                          ...prev.personal_information.degrees,
                        ];
                        updatedDegrees[2] = value;
                        return {
                          ...prev,
                          personal_information: {
                            ...prev.personal_information,
                            degrees: updatedDegrees,
                          },
                        };
                      });
                    }}
                  />
                  <label htmlFor="third_degree">3rd Degree</label>
                </div>
                <div className="employee-addition-degree-section">
                  <input
                    className="employee-addition-degree"
                    id="level_of_education"
                    name="level_of_education"
                    value={employee.personal_information.level_of_education}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        return {
                          ...prev,
                          personal_information: {
                            ...prev.personal_information,
                            level_of_education: value,
                          },
                        };
                      });
                    }}
                  />
                  <label htmlFor="level_of_education">Level of Education</label>
                </div>
              </div>
            </div>
            <div className="input-section">
              <p>Skills</p>
              <div className="employee-addition-skills-container">
                <div className="employee-addition-skills-section">
                  <label htmlFor="hard_skills">Hard Skills</label>
                  <textarea
                    placeholder="Matplotlib, React, Springboot, Node.js, Tailwind CSS"
                    className="employee-addition-skill-textarea"
                    id="hard_skills"
                    name="hard_skills"
                    value={employee.personal_information.hard_skills.join(", ")}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        return {
                          ...prev,
                          personal_information: {
                            ...prev.personal_information,
                            hard_skills: [...value.split(", ")],
                          },
                        };
                      });
                    }}
                  />
                </div>

                <div className="employee-addition-skills-section">
                  <label htmlFor="soft_skills">Soft Skills</label>
                  <textarea
                    placeholder="Teamwork, User-centricity, High Agency, Accountability"
                    className="employee-addition-skill-textarea"
                    id="soft_skills"
                    name="soft_skills"
                    value={employee.personal_information.soft_skills.join(", ")}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        return {
                          ...prev,
                          personal_information: {
                            ...prev.personal_information,
                            soft_skills: [...value.split(", ")],
                          },
                        };
                      });
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="job-information-input">
            <span className="job-information-title">Job Information</span>
            <div className="input-section">
              <div className="employee-addition-type-of-hire-and-salary">
                <div className="employee-addition-type-of-hire-container">
                  <label htmlFor="type_of_hire">Type of Hire</label>
                  <select
                    id="type_of_hire"
                    name="type_of_hire"
                    value={employee.job_information.type_of_hire}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        return {
                          ...prev,
                          job_information: {
                            ...prev.job_information,
                            type_of_hire: value,
                          },
                        };
                      });
                    }}
                  >
                    <option value="office">Office</option>
                    <option value="hybrid">Hybrid</option>
                    <option value="remote">Remote</option>
                  </select>
                </div>
                <div className="employee-addition-salary-container">
                  <label htmlFor="salary">Salary</label>
                  <input
                    type="text"
                    id="salary"
                    name="salary"
                    value={employee.job_information.salary}
                    onChange={(event) => {
                      const { value } = event.target;
                      setEmployee((prev) => {
                        return {
                          ...prev,
                          job_information: {
                            ...prev.job_information,
                            salary: value,
                          },
                        };
                      });
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="input-section">
              <p>Achievements</p>
              <div className="employee-addition-achievements-container">
                <div className="employee-addition-achievements-date-container">
                  <label htmlFor="first_date">Date</label>
                  <input
                    type="datetime-local"
                    className="employee-addition-achievements-date"
                    id="first_date"
                    // name="first_date"
                    name="achievement1_date"
                  />
                </div>
                <div className="employee-addition-achievements-container-detail">
                  <label htmlFor="first_detail">Details</label>
                  <textarea
                    className="employee-addition-achievements-detail"
                    id="first_detail"
                    name="achievement1_detail"
                  />
                </div>
              </div>
              <div className="employee-addition-achievements-container">
                <div className="employee-addition-achievements-date-container">
                  <label htmlFor="second_date">Date</label>
                  <input
                    type="datetime-local"
                    className="employee-addition-achievements-date"
                    id="second_date"
                    name="achievement2_date"
                  />
                </div>
                <div className="employee-addition-achievements-container-detail">
                  <label htmlFor="second-detail">Details</label>
                  <textarea
                    className="employee-addition-achievements-detail"
                    id="second-detail"
                    name="achievement2_detail"
                  />
                </div>
              </div>
              <div className="employee-addition-achievements-container">
                <div className="employee-addition-achievements-date-container">
                  <label htmlFor="third_date">Date</label>
                  <input
                    type="datetime-local"
                    className="employee-addition-achievements-date"
                    id="third_date"
                    name="achievement3_date"
                  />
                </div>
                <div className="employee-addition-achievements-container-detail">
                  <label htmlFor="third_detail">Details</label>
                  <textarea
                    className="employee-addition-achievements-detail"
                    id="third_detail"
                    name="achievement3_detail"
                  />
                </div>
              </div>
              <div className="employee-addition-achievements-container">
                <div className="employee-addition-achievements-date-container">
                  <label htmlFor="fourth_date">Date</label>
                  <input
                    type="datetime-local"
                    className="employee-addition-achievements-date"
                    id="fourth_date"
                    name="achievement4_date"
                  />
                </div>
                <div className="employee-addition-achievements-container-detail">
                  <label htmlFor="fourth_detail">Details</label>
                  <textarea
                    className="employee-addition-achievements-detail"
                    id="fourth_detail"
                    name="achievement4_detail"
                  />
                </div>
              </div>
              <div className="employee-addition-achievements-container">
                <div className="employee-addition-achievements-date-container">
                  <label htmlFor="fifth_date">Date</label>
                  <input
                    type="datetime-local"
                    className="employee-addition-achievements-date"
                    id="fifth_date"
                    name="achievement5_date"
                  />
                </div>
                <div className="employee-addition-achievements-container-detail">
                  <label htmlFor="fifth_detail">Details</label>
                  <textarea
                    className="employee-addition-achievements-detail"
                    id="fifth_detail"
                    name="achievement5_detail"
                  />
                </div>
              </div>
            </div>
            <div className="input-section">
              <p>Contributions</p>
              <div className="employee-addition-contributions-container">
                <div className="employee-addition-contributions-date-container">
                  <label htmlFor="first_contribution_date">Date</label>
                  <input
                    type="datetime-local"
                    className="employee-addition-contributions-date"
                    id="first_contribution_date"
                    name="contribution1_date"
                  />
                </div>
                <div className="employee-addition-contribution-type">
                  <label htmlFor="first_contribution_type">
                    Type of Contribution
                  </label>
                  <select
                    id="first_contribution_type"
                    className="contribution-type"
                    name="contribution1_type"
                  >
                    <option value="new_feature">New Feature</option>
                    <option value="bug_fix">Bug Fix</option>
                    <option value="admin">Admin</option>
                    <option value="review">Review</option>
                    <option value="commit">Commit</option>
                  </select>
                </div>
                <div className="employee-addition-contributions-description-container">
                  <label htmlFor="first_description">Description</label>
                  <textarea
                    id="first_description"
                    className="employee-addition-contributions-description"
                    name="contribution1_description"
                  />
                </div>
              </div>
              <div className="employee-addition-contributions-container">
                <div className="employee-addition-contributions-date-container">
                  <label htmlFor="second_contribution_date">Date</label>
                  <input
                    type="datetime-local"
                    className="employee-addition-contributions-date"
                    id="second_contribution_date"
                    name="contribution2_date"
                  />
                </div>
                <div className="employee-addition-contribution-type">
                  <label htmlFor="second_contribution_type">
                    Type of Contribution
                  </label>
                  <select
                    id="second_contribution_type"
                    className="contribution-type"
                    name="contribution2_type"
                  >
                    <option value="new_feature">New Feature</option>
                    <option value="bug_fix">Bug Fix</option>
                    <option value="admin">Admin</option>
                    <option value="review">Review</option>
                    <option value="commit">Commit</option>
                  </select>
                </div>
                <div className="employee-addition-contributions-description-container">
                  <label htmlFor="second_description">Description</label>
                  <textarea
                    id="second_description"
                    className="employee-addition-contributions-description"
                    name="contribution2_description"
                  />
                </div>
              </div>
              <div className="employee-addition-contributions-container">
                <div className="employee-addition-contributions-date-container">
                  <label htmlFor="third_contribution_date">Date</label>
                  <input
                    type="datetime-local"
                    className="employee-addition-contributions-date"
                    id="third_contribution_date"
                    name="contribution3_date"
                  />
                </div>
                <div className="employee-addition-contribution-type">
                  <label htmlFor="third_contribution_type">
                    Type of Contribution
                  </label>
                  <select
                    id="third_contribution_type"
                    className="contribution-type"
                    name="contribution3_type"
                  >
                    <option value="new_feature">New Feature</option>
                    <option value="bug_fix">Bug Fix</option>
                    <option value="admin">Admin</option>
                    <option value="review">Review</option>
                    <option value="commit">Commit</option>
                  </select>
                </div>
                <div className="employee-addition-contributions-description-container">
                  <label htmlFor="third_description">Description</label>
                  <textarea
                    id="third_description"
                    className="employee-addition-contributions-description"
                    name="contribution3_description"
                  />
                </div>
              </div>
              <div className="employee-addition-contributions-container">
                <div className="employee-addition-contributions-date-container">
                  <label htmlFor="fourth_contribution_date">Date</label>
                  <input
                    type="datetime-local"
                    className="employee-addition-contributions-date"
                    id="fourth_contribution_date"
                    name="contribution4_date"
                  />
                </div>
                <div className="employee-addition-contribution-type">
                  <label htmlFor="fourth_contribution_type">
                    Type of Contribution
                  </label>
                  <select
                    id="fourth_contribution_type"
                    className="contribution-type"
                    name="contribution4_type"
                  >
                    <option value="new_feature">New Feature</option>
                    <option value="bug_fix">Bug Fix</option>
                    <option value="admin">Admin</option>
                    <option value="review">Review</option>
                    <option value="commit">Commit</option>
                  </select>
                </div>
                <div className="employee-addition-contributions-description-container">
                  <label htmlFor="fourth_description">Description</label>
                  <textarea
                    id="fourth_description"
                    className="employee-addition-contributions-description"
                    name="contribution4_description"
                  />
                </div>
              </div>
              <div className="employee-addition-contributions-container">
                <div className="employee-addition-contributions-date-container">
                  <label htmlFor="fifth_contribution_date">Date</label>
                  <input
                    type="datetime-local"
                    className="employee-addition-contributions-date"
                    id="fifth_contribution_date"
                    name="contribution5_date"
                  />
                </div>
                <div className="employee-addition-contribution-type">
                  <label htmlFor="fifth_contribution_type">
                    Type of Contribution
                  </label>
                  <select
                    id="fifth_contribution_type"
                    className="contribution-type"
                    name="contribution5_type"
                  >
                    <option value="new_feature">New Feature</option>
                    <option value="bug_fix">Bug Fix</option>
                    <option value="admin">Admin</option>
                    <option value="review">Review</option>
                    <option value="commit">Commit</option>
                  </select>
                </div>
                <div className="employee-addition-contributions-description-container">
                  <label htmlFor="fifth_description">Description</label>
                  <textarea
                    id="fifth_description"
                    className="employee-addition-contributions-description"
                    name="contribution5_description"
                  />
                </div>
              </div>
            </div>
          </div>
          <button type="submit" className="btn employee-addition-submit-btn">
            Submit
          </button>
        </form>
      </div>
    )
  );
};

export default EmployeeAdditionPage;
