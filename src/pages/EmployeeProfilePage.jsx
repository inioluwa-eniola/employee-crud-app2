import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import SkillBadge from "../components/SkillBadge";
import { useParams } from "react-router";
import { getEmployee } from "../services/employee";
import { MdOutlineEmail } from "react-icons/md";
import { HiDevicePhoneMobile } from "react-icons/hi2";
import { LiaPassportSolid } from "react-icons/lia";
import { FiEdit3 } from "react-icons/fi";
import { GoDotFill } from "react-icons/go";
import { IoArrowBackOutline } from "react-icons/io5";
import "../index.css";

// Helper Functions

const getInitials = (name = "") =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

const contributionsGrid = [
  0, 0, 0, 1, 2, 3, 4, 2, 3, 4, 4, 3, 3, 1, 2, 0, 0, 0, 1, 2, 3, 4, 2, 3, 4, 4,
  3, 3, 1, 2, 0, 0, 0, 1, 2, 3, 4, 2, 3, 4, 4, 3, 3, 1, 2, 0, 0, 0, 1, 2, 3, 4,
  2, 3, 4, 4, 3, 3, 1, 2, 0, 0, 0, 1, 2, 3, 4, 2, 3, 4, 4, 3, 3, 1, 2, 0, 0, 0,
  1, 2, 3, 4, 2, 3, 4, 4, 3, 3, 1, 2, 0, 0, 0, 1, 2, 3, 4, 2, 3, 4, 4, 3, 3, 1,
  2, 0, 0, 0, 1, 2, 3, 4, 2, 3, 4, 4, 3, 3, 1, 2, 0, 0, 0, 1, 2, 3, 4, 2, 3, 4,
  4, 3, 3, 1, 2, 0, 0, 0, 1, 2, 3, 4, 2, 3, 4, 4, 3, 3, 1, 2, 0, 0, 0, 1, 2, 3,
  4, 2, 3, 4, 4, 3, 3, 1, 2, 0, 0, 0, 1, 2, 3, 4, 2, 3, 4, 4, 3, 3, 1, 2,
];

const EmployeeProfilePage = () => {
  const [employee, setEmployee] = useState(null);
  const [activeTab, setActiveTab] = useState("personal-information");
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEmployee = async () => {
      const data = await getEmployee(id);
      setEmployee(data);
    };
    fetchEmployee();
  }, [id]);

  useEffect(() => {
    console.log(employee)
  }, [employee])

  if (!employee) return null;

  const {
    basic_information: bi,
    personal_information: pi,
    job_information: ji,
  } = employee;

  return (
    <div className="employee-profile-page">
      <div className="employee-profile">
        <div className="employee-profile-header">
          <div
            className="employee-profile-header-back"
            onClick={() => {
              navigate("/employees");
            }}
          >
            <IoArrowBackOutline />
            <p>Back</p>
          </div>
        </div>
        <div className="employee-profile-body">
          <div className="employee-profile-sidebar">
            <div className="employee-profile-sidebar-cover">
              {/* Avatar and background */}
              <div className="employee-profile-sidebar-avatar-container">
                {bi.image_url ? (
                  <img
                    src={bi?.image_url}
                    alt={`${bi.first_name} ${bi.last_name}`}
                    className="employee-profile-sidebar-avatar-img"
                  />
                ) : (
                  <div className="employee-profile-sidebar-avatar-initials">
                    {getInitials(bi.name)}
                  </div>
                )}
              </div>
            </div>
            {/* employee profile and identity */}
            <div className="employee-profile-sidebar-identity">
              <h2 className="employee-profile-sidebar-name">{`${bi.first_name} ${bi.last_name}`}</h2>
              <p className="employee-profile-sidebar-role">{bi.role}</p>
              <p className="employee-profile-sidebar-worker-id">
                #{bi.worker_id}
              </p>
            </div>
            <hr className="employee-profile-main-divider" />
            {/* Contact section */}
            <div className="employee-profile-sidebar-container">
              <div className="employee-profile-sidebar-section">
                <p className="employee-profile-sidebar-section-label">
                  Contact
                </p>

                <div className="employee-profile-sidebar-info-row">
                  <div className="employee-profile-sidebar-info-icon">
                    <MdOutlineEmail />
                  </div>
                  <div>
                    <p className="employee-profile-sidebar-info-label">Email</p>
                    <p className="employee-profile-sidebar-info-value">
                      {bi.email}
                    </p>
                  </div>
                </div>

                <div className="employee-profile-sidebar-info-row">
                  <div className="employee-profile-sidebar-info-icon">
                    <HiDevicePhoneMobile />
                  </div>
                  <div>
                    <p className="employee-profile-sidebar-info-label">Phone</p>
                    <p className="employee-profile-sidebar-info-value">
                      {bi.phone_number}
                    </p>
                  </div>
                </div>

                <div className="employee-profile-sidebar-info-row">
                  <div className="employee-profile-sidebar-info-icon">
                    <LiaPassportSolid />
                  </div>
                  <div>
                    <p className="employee-profile-sidebar-info-label">
                      Nationality
                    </p>
                    <p className="employee-profile-sidebar-info-value">
                      {pi.nationality}
                    </p>
                  </div>
                </div>
              </div>
              <Link
                className="link employee-profile-sidebar-edit-icon"
                to={`/employees/${id}/edit_basic_information`}
              >
                <FiEdit3 className="employee-profile-main-section-header-edit-icon" />
              </Link>
            </div>
            <hr className="employee-profile-sidebar-divider" />
            {/* Employment section */}
            <div className="employee-profile-sidebar-section">
              <p className="employee-profile-sidebar-section-label">
                Employment
              </p>

              <div className="employee-profile-sidebar-info-row">
                <div>
                  <p className="employee-profile-sidebar-info-label">Status</p>
                  {bi.status === "active" || bi.status === "inactive"
                    ? bi.status
                    : "on leave"}
                </div>
              </div>

              <div className="employee-profile-sidebar-info-row">
                <div>
                  <p className="employee-profile-sidebar-info-label">
                    Type of hire
                  </p>
                  <span className="employee-profile-sidebar-info-value">
                    {ji.type_of_hire}
                  </span>
                </div>
              </div>

              <div className="employee-profile-sidebar-info-row">
                <div>
                  <p className="employee-profile-sidebar-info-label">Gender</p>
                  <p className="employee-profile-sidebar-info-value">
                    {bi.gender}
                  </p>
                </div>
              </div>
              <div className="employee-profile-sidebar-info-row">
                <div>
                  <p className="employee-profile-sidebar-info-label">Age</p>
                  <p className="employee-profile-sidebar-info-value">
                    {pi.age}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="employee-profile-main">
            <div className="employee-profile-main-header">
              {["Personal Information", "Job Information"].map(
                (item, index) => (
                  <div
                    key={index}
                    className={`employee-profile-main-header-button ${activeTab === item.toLowerCase().replace(" ", "-") ? activeTab : ""}`}
                    onClick={() =>
                      setActiveTab(item.toLowerCase().replace(" ", "-"))
                    }
                  >
                    {item}
                  </div>
                ),
              )}
            </div>
            <div className="employee-profile-main-salary-section">
              <p className="employee-profile-main-salary-text">Salary</p>
              <p className="employee-profile-main-salary">
                ${ji.salary.toLocaleString()}
              </p>
            </div>
            <div className="employee-profile-main-section">
              {activeTab === "personal-information" && (
                <>
                  <div className="employee-profile-main-section-header">
                    <div className="employee-profile-main-section-header-text">
                      {/* <CgProfile className="employee-profile-main-section-header-icon" /> */}
                      <h2>Personal Information</h2>
                    </div>
                    <Link
                      className="link"
                      to={`/employees/${id}/edit_personal_information`}
                    >
                      <FiEdit3 className="employee-profile-main-section-header-edit-icon" />
                    </Link>
                  </div>
                  <div className="employee-profile-main-section-body">
                    <div className="employee-profile-main-section-body-section">
                      <p>Address</p>
                      <div className="employee-profile-main-section-address">
                        <span>
                          {pi.home_address.address}{" "}
                          {pi.home_address.address_line_2 ?? ""}{" "}
                          {pi.home_address.city} {pi.home_address.state ?? ""}
                          {pi.home_address.city} {pi.home_address.country ?? ""},{" "}
                          {pi.home_address.postal_code}
                        </span>
                      </div>
                    </div>
                    <hr className="employee-profile-main-divider" />
                    <div className="employee-profile-main-section-body-section">
                      <p>Level of Education</p>
                      <div className="employee-profile-main-section-degrees">
                        <ul>
                          {pi.degrees.map((degree) => (
                            <li>
                              <GoDotFill />
                              {degree}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <hr className="employee-profile-main-divider" />

                    <div className="employee-profile-main-section-body-section">
                      <p>Hard Skills</p>
                      <div className="employee-profile-main-section-skills">
                        {pi.hard_skills.map((skill, index) => (
                          <SkillBadge key={index} skill={skill} />
                        ))}
                      </div>
                    </div>
                    <hr className="employee-profile-main-divider" />

                    <div className="employee-profile-main-section-body-section">
                      <p>Soft Skills</p>
                      <div className="employee-profile-main-section-skills">
                        {pi.soft_skills.map((skill, index) => (
                          <SkillBadge key={index} skill={skill} big={true} />
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {activeTab === "job-information" && (
              <div className="employee-profile-main-section">
                <div className="employee-profile-main-section-header">
                  <div className="employee-profile-main-section-header-text">
                    {/* <CgProfile className="employee-profile-main-section-header-icon" /> */}
                    <h2>Job Information</h2>
                  </div>
                  <Link
                    className="link"
                    to={`/employees/${id}/edit_job_information`} 
                  >
                    <FiEdit3 className="employee-profile-main-section-header-edit-icon" />
                  </Link>
                </div>

                <div className="employee-profile-main-section-body">
                  <div className="employee-profile-main-section-body-job-section">
                    <p>Acievements</p>
                    <div className="employee-profile-main-section-achievements">
                      <ul>
                        {ji.achievements.map((achievement, index) => achievement.date && (
                          <li key={index}>
                            <GoDotFill />
                            <span className="achivement-date">
                              {achievement.date && new Date(achievement.date).toLocaleDateString(
                                "en-US",
                                {
                                  dateStyle: "long",
                                },
                              )}
                            </span>
                            {achievement.detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <hr className="employee-profile-main-divider" />

                  <div className="employee-profile-main-section-body-job-section">
                    <p>Contributions</p>
                    <div className="employee-profile-main-section-body-job-section-contributions">
                      {contributionsGrid.map((item, index) => (
                        <div
                          key={index}
                          className={`contribution-square-level-${item}`}
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfilePage;
