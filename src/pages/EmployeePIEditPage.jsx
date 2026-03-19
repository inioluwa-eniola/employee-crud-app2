import { useNavigate, useParams } from "react-router";
import { IoArrowBackOutline } from "react-icons/io5";

const EmployeePIEditPage = () => {
  const { id } = useParams()
  const navigate = useNavigate();
  return (
    <div className="page">
      <div className="employee-addition-back" onClick={() => navigate(`/employees/${id}`)}>
        <IoArrowBackOutline />
        <p>Back</p>
      </div>
      <form className="employee-addition-form">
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
        <button type="submit" className="btn employee-addition-submit-btn">
          Submit
        </button>
      </form>
    </div>
  );
};

export default EmployeePIEditPage;
