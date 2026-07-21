function DepartmentTable() {
  return (
    <div className="box">

      <h2>Department Performance</h2>

      <table>

        <thead>
          <tr>
            <th>Department</th>
            <th>Performance</th>
          </tr>
        </thead>

        <tbody>

          <tr>
            <td>CSE</td>
            <td>90%</td>
          </tr>
            <tr>
            <td>AI&DS</td>
            <td>95%</td>
          </tr>

          <tr>
            <td>ECE</td>
            <td>85%</td>
          </tr>

          <tr>
            <td>EEE</td>
            <td>80%</td>
          </tr>

          <tr>
            <td>Mechanical</td>
            <td>78%</td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}

export default DepartmentTable;