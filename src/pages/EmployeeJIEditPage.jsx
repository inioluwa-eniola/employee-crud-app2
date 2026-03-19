import { useNavigate, useParams } from "react-router";
import { IoArrowBackOutline } from "react-icons/io5";

const EmployeeAdditionPage = () => {
  const navigate = useNavigate();
  const { id } = useParams()
  return (
    <div className="page">
      <div className="employee-addition-back" onClick={() => navigate(`/employees/${id}`)}>
        <IoArrowBackOutline />
        <p>Back</p>
      </div>
      <form className="employee-addition-form">
        <div className="job-information-input">
          <span className="job-information-title">Job Information</span>
          <div className="input-section">
            <div className="employee-addition-type-of-hire-and-salary">
              <div className="employee-addition-type-of-hire-container">
                <label htmlFor="type-of-hire">Type of Hire</label>
                <select id="type-of-hire" name="type-of-hire">
                  <option>Office</option>
                  <option>Hybrid</option>
                  <option>Remote</option>
                </select>
              </div>
              <div className="employee-addition-salary-container">
                <label htmlFor="salary">Salary</label>
                <input type="text" id="salary" name="salary" />
              </div>
            </div>
          </div>
          <div className="input-section">
            <p>Achievements</p>
            <div className="employee-addition-achievements-container">
              <div className="employee-addition-achievements-date-container">
                <label htmlFor="date-1">Date</label>
                <input
                  type="datetime-local"
                  className="employee-addition-achievements-date"
                  id="date-1"
                  name="date-1"
                />
              </div>
              <div className="employee-addition-achievements-container-detail">
                <label htmlFor="detail-1">Details</label>
                <textarea
                  className="employee-addition-achievements-detail"
                  id="detail-1"
                />
              </div>
            </div>
            <div className="employee-addition-achievements-container">
              <div className="employee-addition-achievements-date-container">
                <label htmlFor="date-2">Date</label>
                <input
                  type="datetime-local"
                  className="employee-addition-achievements-date"
                  id="date-2"
                  name="date-2"
                />
              </div>
              <div className="employee-addition-achievements-container-detail">
                <label htmlFor="detail-2">Details</label>
                <textarea
                  className="employee-addition-achievements-detail"
                  id="detail-2"
                />
              </div>
            </div>
            <div className="employee-addition-achievements-container">
              <div className="employee-addition-achievements-date-container">
                <label htmlFor="date-3">Date</label>
                <input
                  type="datetime-local"
                  className="employee-addition-achievements-date"
                  id="date-3"
                  name="date-3"
                />
              </div>
              <div className="employee-addition-achievements-container-detail">
                <label htmlFor="detail-3">Details</label>
                <textarea
                  className="employee-addition-achievements-detail"
                  id="detail-3"
                />
              </div>
            </div>
            <div className="employee-addition-achievements-container">
              <div className="employee-addition-achievements-date-container">
                <label htmlFor="date-4">Date</label>
                <input
                  type="datetime-local"
                  className="employee-addition-achievements-date"
                  id="date-4"
                  name="date-4"
                />
              </div>
              <div className="employee-addition-achievements-container-detail">
                <label htmlFor="detail-4">Details</label>
                <textarea
                  className="employee-addition-achievements-detail"
                  id="detail-4"
                />
              </div>
            </div>
            <div className="employee-addition-achievements-container">
              <div className="employee-addition-achievements-date-container">
                <label htmlFor="date-5">Date</label>
                <input
                  type="datetime-local"
                  className="employee-addition-achievements-date"
                  id="date-5"
                  name="date-5"
                />
              </div>
              <div className="employee-addition-achievements-container-detail">
                <label htmlFor="detail-5">Details</label>
                <textarea
                  className="employee-addition-achievements-detail"
                  id="detail-5"
                />
              </div>
            </div>
          </div>
          <div className="input-section">
            <p>Contributions</p>
            <div className="employee-addition-contributions-container">
              <div className="employee-addition-contributions-date-container">
                <label htmlFor="contribution-date-1">Date</label>
                <input
                  type="datetime-local"
                  className="employee-addition-contributions-date"
                  id="contribution-date-1"
                  name="contribution-date-1"
                />
              </div>
              <div className="employee-addition-contribution-type">
                <label htmlFor="contribution-type-1">
                  Type of Contribution
                </label>
                <select
                  id="contribution-type-1"
                  name="contribution-type-1"
                  className="contribution-type"
                >
                  <option>New Feature</option>
                  <option>Bug Fix</option>
                  <option>Admin</option>
                </select>
              </div>
              <div className="employee-addition-contributions-description-container">
                <label htmlFor="description-1">Description</label>
                <textarea
                  id="description-1"
                  name="description-1"
                  className="employee-addition-contributions-description"
                />
              </div>
            </div>
            <div className="employee-addition-contributions-container">
              <div className="employee-addition-contributions-date-container">
                <label htmlFor="contribution-date-2">Date</label>
                <input
                  type="datetime-local"
                  className="employee-addition-contributions-date"
                  id="contribution-date-2"
                  name="contribution-date-2"
                />
              </div>
              <div className="employee-addition-contribution-type">
                <label htmlFor="contribution-type-2">
                  Type of Contribution
                </label>
                <select
                  id="contribution-type-2"
                  name="contribution-type-2"
                  className="contribution-type"
                >
                  <option>New Feature</option>
                  <option>Bug Fix</option>
                  <option>Admin</option>
                </select>
              </div>
              <div className="employee-addition-contributions-description-container">
                <label htmlFor="description-2">Description</label>
                <textarea
                  id="description-2"
                  name="description-2"
                  className="employee-addition-contributions-description"
                />
              </div>
            </div>
            <div className="employee-addition-contributions-container">
              <div className="employee-addition-contributions-date-container">
                <label htmlFor="contribution-date-3">Date</label>
                <input
                  type="datetime-local"
                  className="employee-addition-contributions-date"
                  id="contribution-date-3"
                  name="contribution-date-3"
                />
              </div>
              <div className="employee-addition-contribution-type">
                <label htmlFor="contribution-type-3">
                  Type of Contribution
                </label>
                <select
                  id="contribution-type-3"
                  name="contribution-type-3"
                  className="contribution-type"
                >
                  <option>New Feature</option>
                  <option>Bug Fix</option>
                  <option>Admin</option>
                </select>
              </div>
              <div className="employee-addition-contributions-description-container">
                <label htmlFor="description-3">Description</label>
                <textarea
                  id="description-3"
                  name="description-3"
                  className="employee-addition-contributions-description"
                />
              </div>
            </div>
            <div className="employee-addition-contributions-container">
              <div className="employee-addition-contributions-date-container">
                <label htmlFor="contribution-date-4">Date</label>
                <input
                  type="datetime-local"
                  className="employee-addition-contributions-date"
                  id="contribution-date-4"
                  name="contribution-date-4"
                />
              </div>
              <div className="employee-addition-contribution-type">
                <label htmlFor="contribution-type-4">
                  Type of Contribution
                </label>
                <select
                  id="contribution-type-4"
                  name="contribution-type-4"
                  className="contribution-type"
                >
                  <option>New Feature</option>
                  <option>Bug Fix</option>
                  <option>Admin</option>
                </select>
              </div>
              <div className="employee-addition-contributions-description-container">
                <label htmlFor="description-4">Description</label>
                <textarea
                  id="description-4"
                  name="description-4"
                  className="employee-addition-contributions-description"
                />
              </div>
            </div>
            <div className="employee-addition-contributions-container">
              <div className="employee-addition-contributions-date-container">
                <label htmlFor="contribution-date-5">Date</label>
                <input
                  type="datetime-local"
                  className="employee-addition-contributions-date"
                  id="contribution-date-5"
                  name="contribution-date-5"
                />
              </div>
              <div className="employee-addition-contribution-type">
                <label htmlFor="contribution-type-5">
                  Type of Contribution
                </label>
                <select
                  id="contribution-type-5"
                  name="contribution-type-5"
                  className="contribution-type"
                >
                  <option>New Feature</option>
                  <option>Bug Fix</option>
                  <option>Admin</option>
                </select>
              </div>
              <div className="employee-addition-contributions-description-container">
                <label htmlFor="description-5">Description</label>
                <textarea
                  id="description-5"
                  name="description-5"
                  className="employee-addition-contributions-description"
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

export default EmployeeAdditionPage;
