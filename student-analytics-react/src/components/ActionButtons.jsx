function ActionButtons() {

  function viewReport() {
    alert("Opening Student Analytics Report...");
  }

  function downloadReport() {
    alert("Student Report Downloaded Successfully");
  }

  return (
    <div>

      <button onClick={viewReport}>
        View Report
      </button>

      <button onClick={downloadReport}>
        Download Report
      </button>

    </div>
  );
}

export default ActionButtons;