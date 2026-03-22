import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { IoArrowBackOutline } from "react-icons/io5";
import { getEmployee, updateJI } from "../services/employee";

const EmployeeAdditionPage = () => {
  const [employee, setEmployee] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchEmployee = async () => {
      const employee = await getEmployee(id);
      setEmployee(employee);
    };
    fetchEmployee();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);
    console.log({ data });

    const payload = {
      type_of_hire: data.type_of_hire,
      salary: data.salary,
      achievements: [
        { date: data.achievement1_date, detail: data.achievement1_detail },
        { date: data.achievement2_date, detail: data.achievement2_detail },
        { date: data.achievement3_date, detail: data.achievement3_detail },
        { date: data.achievement4_date, detail: data.achievement4_detail },
        { date: data.achievement5_date, detail: data.achievement5_detail },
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
          description: data.contribution2_description,
        },
        {
          date: data.contribution3_date,
          type: data.contribution3_type,
          description: data.contribution3_description,
        },
        {
          date: data.contribution4_date,
          type: data.contribution4_type,
          description: data.contribution4_description,
        },
        {
          date: data.contribution5_date,
          type: data.contribution5_type,
          description: data.contribution5_description,
        },
      ],
    };

    const response = await updateJI(id, payload);
    console.log(response);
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
