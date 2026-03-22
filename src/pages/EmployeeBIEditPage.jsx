import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { IoArrowBackOutline } from "react-icons/io5";
import { getEmployee, updateBI } from "../services/employee";

const EmployeeBIEditPage = () => {
  const [employee, setEmployee] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();
  // const { basic_information: bi } = employee;

  useEffect(() => {
    const fetchEmployee = async () => {
      const employee = await getEmployee(id);
      setEmployee(employee);
      console.log({ employee });
    };
    fetchEmployee();
  }, []);

  useEffect(() => {
    console.log("This is the saved employee:", employee);
  }, [employee]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    console.log({ data });

    const payload = {
      image_url: data.image_url,
      first_name: data.first_name,
      last_name: data.last_name,
      role: data.role,
      status: data.status,
      gender: data.gender,
      email: data.email,
      phone_number: data.phone_number,
    };

    console.log({ payload });

    const response = await updateBI(id, payload);
    if (response) navigate(`/employees/${id}`);
  };

  return (
    employee && (
      <div className="page">
        <div
          className="employee-addition-back"
          onClick={() => navigate(`/employees/${id}`)}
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
                      console.log(event.target.value);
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
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>On Leave</option>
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
                    <option>Male</option>
                    <option>Female</option>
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
          <button type="submit" className="btn employee-addition-submit-btn">
            Submit
          </button>
        </form>
      </div>
    )
  );
};

export default EmployeeBIEditPage;
