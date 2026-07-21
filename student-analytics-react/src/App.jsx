import "./App.css";

import Navbar from "./components/Navbar";
import DashboardCards from "./components/DashboardCards";
import DepartmentTable from "./components/DepartmentTable";
import StudentStatus from "./components/StudentStatus";
import ActionButtons from "./components/ActionButtons";

function App() {
  return (
    <div className="container">
      <Navbar />

      <DashboardCards />

      <section className="report">
        <DepartmentTable />

        <StudentStatus />
      </section>

      <ActionButtons />
    </div>
  );
}

export default App;