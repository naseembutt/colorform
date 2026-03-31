export default function Hobbies() {
  return (
    <div style={{ display: 'flex', color: 'white', marginBottom: '15px' }}>
      <label style={{ width: '150px', fontWeight: 'bold' }}>HOBBIES:</label>
      <div style={{ marginLeft: '10px' }}>
        <span style={{ marginRight: '15px' }}>Drawing <input type="checkbox" /></span>
        <span style={{ marginRight: '15px' }}>Singing <input type="checkbox" /></span>
        <span style={{ marginRight: '15px' }}>Dancing <input type="checkbox" /></span>
        <span style={{ marginRight: '15px' }}>Sketching <input type="checkbox" /></span>
        <div style={{ marginTop: '10px' }}>
          Others <input type="checkbox" /> 
          <input type="text" style={{ marginLeft: '10px', width: '200px' }} />
        </div>
      </div>
    </div>
  );
}