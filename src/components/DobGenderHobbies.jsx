export default function DobGenderHobbies() {
  return (
    <div style={{ color: 'white' }}>
      {/* DOB */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
        <label style={{ width: '150px', fontWeight: 'bold' }}>DATE OF BIRTH:</label>
        <select style={{ marginLeft: '10px' }}><option>Day:</option></select>
        <select style={{ marginLeft: '5px' }}><option>Month:</option></select>
        <select style={{ marginLeft: '5px' }}><option>Year:</option></select>
      </div>
      
      {/* Gender */}
      <div style={{ marginBottom: '15px' }}>
        <label style={{ fontWeight: 'bold' }}>GENDER:</label>
        <input type="radio" name="gender" style={{ marginLeft: '25px' }} /> Male
        <input type="radio" name="gender" style={{ marginLeft: '10px' }} /> Female
      </div>

      {/* Hobbies */}
      <div style={{ marginBottom: '15px' }}>
        <label style={{ fontWeight: 'bold' }}>HOBBIES:</label>
        <input type="checkbox" style={{ marginLeft: '15px' }} /> Drawing
        <input type="checkbox" style={{ marginLeft: '10px' }} /> Singing
        <input type="checkbox" style={{ marginLeft: '10px' }} /> Dancing
        <input type="checkbox" style={{ marginLeft: '10px' }} /> Sketching
        <br />Others <input type="checkbox" style={{ marginLeft: '10px' }} />
        <input type="text" style={{ padding: '3px', marginLeft: '10px' }} />
      </div>
    </div>
  );
}