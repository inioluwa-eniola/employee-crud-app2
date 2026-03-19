import { GoDotFill } from "react-icons/go";

const StatusBadge = ({ status }) => {
  let statusText;

  if (status) {
    if (status === "active") {
      statusText = "active";
    } else if (status === "inactive") {
      statusText = "inactive";
    } else {
      statusText = "on-leave";
    }
  }

  return (
    <div
      className={`table-${statusText}-status-container`}
    >
      <GoDotFill />
      <p>{statusText}</p>
    </div>
  );
};

export default StatusBadge;
