import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router";
import { IoArrowBackOutline } from "react-icons/io5";
import { updateBI } from "../services/employee";

const EmployeeBIEditPage = () => {
  const [reqObj, setReqObj] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  const formRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(formRef.current);
    const obj = Object.fromEntries(formData);
    console.log(obj);

    const bi = {
      image_url: obj.image_url,
      name: `${obj.first_name} ${obj.last_name}`,
      email: obj.email,
      phone_number: obj.phone_number,
      role: obj.role,
      status: obj.status,
      gender: obj.gender,
    };
    setReqObj(bi)
  };

  useEffect(() => {
    const node = formRef.current;
    node.addEventListener("submit", handleSubmit);
    return () => node.removeEventListener("submit", handleSubmit);
  }, []);

  useEffect(() => {
    const updateBasicInfo = async () => {
      const response = await updateBI()
      
    }
    updateBasicInfo()
  }, [reqObj])

  return (
    <div className="page">
      <div
        className="employee-addition-back"
        onClick={() => navigate(`/employees/${id}`)}
      >
        <IoArrowBackOutline />
        <p>Back</p>
      </div>
      <form ref={formRef} className="employee-addition-form">
        <div className="basic-information-input">
          <span className="basic-information-title">Basic Information</span>
          <div className="input-section">
            <span>Image URL</span>
            <input
              className="employee-addition-image-url"
              id="image-url"
              type="text"
              name="image-url"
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
        <button type="submit" className="btn employee-addition-submit-btn">
          Submit
        </button>
      </form>
    </div>
  );
};

export default EmployeeBIEditPage;
