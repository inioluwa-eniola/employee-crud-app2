import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { IoArrowBackOutline } from "react-icons/io5";
import { getEmployee } from "../services/employee";
import { updatePI } from "../services/employee";

const EmployeePIEditPage = () => {
  const [employee, setEmployee] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEmployee = async () => {
      const employee = await getEmployee(id);
      console.log({ employee });
      setEmployee(employee);
    };
    fetchEmployee();
  }, []);

  useEffect(() => {
    console.log(employee);
  }, [employee]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);
    console.log({ data });

    const payload = {
      home_address: {
        address: data.address_line_1,
        address_line_2: data.address_line_2,
        city: data.city,
        state: data.state,
        country: data.country,
        postal_code: data.postal_code,
      },
      age: data.age,
      nationality: data.nationality,
      level_of_education: data.level_of_education,
      degrees: [data.first_degree, data.second_degree],
      hard_skills: data.hard_skills.split(", "),
      soft_skills: data.soft_skills.split(", "),
    };

    const response = await updatePI(id, payload);
    console.log({ response });
    
    if(response) navigate(`/employees/${id}`)
  };

  if (!employee) return null;

  return (
    <div className="page">
      <div
        className="employee-addition-back"
        onClick={() => navigate(`/employees/${id}`)}
      >
        <IoArrowBackOutline />
        <p>Back</p>
      </div>
      <form onSubmit={handleSubmit} className="employee-addition-form">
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
                        ...prev.personal_information,
                        level_of_education: value,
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
        <button type="submit" className="btn employee-addition-submit-btn">
          Submit
        </button>
      </form>
    </div>
  );
};

export default EmployeePIEditPage;
