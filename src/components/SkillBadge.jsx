import React from "react";

const badgeColors = [
  "#A3C1AD",
  "#779ECB",
  "#A78BFA",
  "#FF686B",
  "#DCAE96",
  "#8494FF",
  "#80FFDB",
  "#85C1CC",
  "#FFB7B2",
  "#FFDAB9",
];

const randomBadgeColor = () => {
  return badgeColors[Math.floor(Math.random() * badgeColors.length)];
};

const SkillBadge = ({ skill, big = false }) => {
  return big ? (
    <div className="badge-big" style={{ backgroundColor: randomBadgeColor() }}>
      <p>{skill}</p>
    </div>
  ) : (
    <div className="badge" style={{ backgroundColor: randomBadgeColor() }}>
      <p>{skill}</p>
    </div>
  );
};

export default SkillBadge;
