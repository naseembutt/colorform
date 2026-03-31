export default function QualificationTable() {
  const rows = [
    { no: "1", exam: "Class X" },
    { no: "2", exam: "Class XII" },
    { no: "3", exam: "Graduation" },
    { no: "4", exam: "Masters" }
  ];

  return (
    <div style={{ color: 'white', marginBottom: '20px' }}>
      <label style={{ fontWeight: 'bold' }}>QUALIFICATION:</label>
      <table border="1" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px', borderColor: 'white' }}>
        <thead>
          <tr style={{ textAlign: 'center' }}>
            <th style={{ padding: '5px' }}>Sl.No. Examination</th>
            <th>Board</th>
            <th>Percentage</th>
            <th>Year of Passing</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((item) => (
            <tr key={item.no}>
              <td style={{ padding: '5px' }}>{item.no} &nbsp;&nbsp; {item.exam}</td>
              <td><input type="text" style={{ width: '90%', margin: '2px' }} /></td>
              <td><input type="text" style={{ width: '90%', margin: '2px' }} /></td>
              <td><input type="text" style={{ width: '90%', margin: '2px' }} /></td>
            </tr>
          ))}
          <tr style={{ textAlign: 'center', fontSize: '12px' }}>
            <td colSpan="2"></td>
            <td>(10 char max)</td>
            <td>(upto 2 decimal)</td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}