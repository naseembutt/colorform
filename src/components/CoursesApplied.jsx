export default function CoursesApplied() {
  return (
    <div style={{ color: 'white', marginBottom: '20px' }}>
      <label style={{ fontWeight: 'bold' }}>COURSES APPLIED FOR:</label>
      <input type="radio" name="course" style={{ marginLeft: '25px' }} /> BCA
      <input type="radio" name="course" style={{ marginLeft: '10px' }} /> B.Com
      <input type="radio" name="course" style={{ marginLeft: '10px' }} /> B.Sc
      <input type="radio" name="course" style={{ marginLeft: '10px' }} /> B.A
    </div>
  );
}