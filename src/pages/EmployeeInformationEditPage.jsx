import { useNavigate } from "react-router";
import { IoArrowBackOutline } from "react-icons/io5";

const EmployeeInformationEditPage = () => {
  const navigate = useNavigate();
  return (
    <div className="page">
      <div
        className="employee-addition-back"
        onClick={() => navigate("/employees")}
      >
        <IoArrowBackOutline />
        <p>Back</p>
      </div>
      <form className="employee-addition-form">
        <div className="basic-information-input">
          <span className="basic-information-title">Basic Information</span>
          <div className="input-section">
            <span>Image URL</span>
            <input
              className="employee-addition-image-url"
              id="image-url"
              type="text"
            />
          </div>
          <div className="input-section">
            <p>Name</p>
            <div className="employee-addition-name">
              <div className="employee-addition-first-name-container">
                <input
                  type="text"
                  className="employee-addition-first-name"
                  id="first-name"
                  name="first-name"
                />
                <label htmlFor="first-name">First</label>
              </div>
              <div className="employee-addition-last-name-container">
                <input
                  type="text"
                  className="employee-addition-last-name"
                  id="last-name"
                  name="last-name"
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
                />
                <label htmlFor="role">Role</label>
              </div>
              <div className="employee-addition-status-container">
                <select
                  type="text"
                  className="employee-addition-status"
                  id="status"
                  name="status"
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
                  />
                  <label htmlFor="email">Email</label>
                </div>
                <div className="employee-addition-phone-number-container">
                  <input
                    className="employee-addition-phone-number"
                    id="phone-number"
                    name="phone-number"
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
                  id="address"
                  name="address"
                />
                <label htmlFor="address">Street Address</label>
              </div>

              <div className="employee-addition-address-section">
                <input
                  className="employee-addition-address"
                  id="address-line-2"
                  name="address-line-2"
                />
                <label htmlFor="address-line-2">Address Line 2</label>
              </div>

              <div className="employee-addition-address-minor">
                <div className="employee-addition-address-minor-section">
                  <input
                    className="employee-addition-address"
                    id="city"
                    name="city"
                  />
                  <label htmlFor="city">City</label>
                </div>

                <div className="employee-addition-address-minor-section">
                  <input
                    className="employee-addition-address"
                    id="state"
                    name="state"
                  />
                  <label htmlFor="state">State/Province/Region</label>
                </div>

                <div className="employee-addition-address-minor-section">
                  <input
                    className="employee-addition-address"
                    id="postal-code"
                    name="postal-code"
                  />
                  <label htmlFor="postal-code">ZIP/Postal Code</label>
                </div>

                <div className="employee-addition-address-minor-section">
                  <input
                    className="employee-addition-address"
                    id="country"
                    name="country"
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
                />
                <label htmlFor="age">Age</label>
              </div>
              <div className="employee-addition-nationality-container">
                <input
                  className="employee-addition-nationality"
                  id="nationality"
                  name="nationality"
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
                  id="1st-degree"
                  name="1st-degree"
                />
                <label htmlFor="1st-degree">1st Degree</label>
              </div>

              <div className="employee-addition-degree-section">
                <input
                  className="employee-addition-degree"
                  id="2nd-degree"
                  name="2nd-degree"
                />
                <label htmlFor="2nd-degree">2nd Degree</label>
              </div>

              <div className="employee-addition-degree-section">
                <input
                  className="employee-addition-degree"
                  id="3rd-degree"
                  name="3rd-degree"
                />
                <label htmlFor="3rd-degree">3rd Degree</label>
              </div>
            </div>
          </div>
          <div className="input-section">
            <p>Skills</p>
            <div className="employee-addition-skills-container">
              <div className="employee-addition-skills-section">
                <label htmlFor="skill">Hard Skills</label>
                <textarea
                  placeholder="Matplotlib, React, Springboot, Node.js, Tailwind CSS"
                  className="employee-addition-skill-textarea"
                  id="skill"
                  name="hard-skill"
                />
              </div>

              <div className="employee-addition-skills-section">
                <label htmlFor="soft-skill">Soft Skills</label>
                <textarea
                  placeholder="Teamwork, User-centricity, High Agency, Accountability"
                  className="employee-addition-skill-textarea"
                  id="soft-skill"
                  name="soft-skill"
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

export default EmployeeInformationEditPage;
