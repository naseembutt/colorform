export default function InputRow({ label, instruction }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
      <label style={{ color: 'white', width: '150px', fontWeight: 'bold' }}>{label}:</label>
      <input type="text" style={{ padding: '3px', marginLeft: '10px' }} />
      {instruction && <span style={{ color: 'white', marginLeft: '10px', fontSize: '14px' }}>{instruction}</span>}
    </div>
  );
}