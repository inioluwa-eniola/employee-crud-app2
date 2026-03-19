import { IoMaleSharp } from "react-icons/io5";
import { IoMdFemale } from "react-icons/io";

const GenderBadge = ({ gender }) => {
  let genderText;

  if (gender) {
    genderText = gender === "male" ? "male" : "female";
  }

  return (
    <div className={`table-${genderText}-gender-container`}>
      {gender === "male" ? (
        <IoMaleSharp className="table-gender-icon"/>
      ) : (
        <IoMdFemale className="table-gender-icon" />
      )}
      <p>{gender}</p>
    </div>
  );
};

export default GenderBadge;
