import Navbar from "../components/Navbar";
import Header from "../components/Header";
import Table from "../components/Table";

const EmployeesPage = () => {

  return (
    <div className="page">
      <Navbar />
      <div>
        <Header />
        <Table />
      </div>
    </div>
  );
};

export default EmployeesPage;
