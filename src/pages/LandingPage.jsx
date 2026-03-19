import React from "react";
import { Link } from "react-router";
const LandingPage = () => {
  return (
    <div>
      This is the landing page
      <Link to="/employees" />
    </div>
  );
};

export default LandingPage;
