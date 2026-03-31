import InputRow from "./components/InputRow";
import DobGenderHobbies from "./components/DobGenderHobbies";
import QualificationTable from "./components/QualificationTable";
import CoursesApplied from "./components/CoursesApplied";

function App() {
  return (
    <div style={{ backgroundColor: '#eeeeee', padding: '40px', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', textDecoration: 'underline', color: '#1a237e' }}>
        STUDENT REGISTRATION FORM
      </h1>
      
      <div style={{ 
        backgroundColor: '#5c6bc0', 
        padding: '30px', 
        border: '2px solid black', 
        maxWidth: '800px', 
        margin: '30px auto' 
      }}>
        {/* Name Sections */}
        <InputRow label="FIRST NAME" instruction="(max 30 characters a-z and A-Z)" />
        <InputRow label="LAST NAME" instruction="(max 30 characters a-z and A-Z)" />
        
        {/* Complex Sections */}
        <DobGenderHobbies />
        
        {/* Email/Mobile Sections */}
        <InputRow label="EMAIL ID" />
        <InputRow label="MOBILE NUMBER" instruction="(10 digit number)" />

        {/* Address Sections */}
        <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '15px' }}>
          <label style={{ color: 'white', width: '150px', fontWeight: 'bold' }}>ADDRESS:</label>
          <textarea rows="4" style={{ padding: '3px', marginLeft: '10px' }}></textarea>
        </div>
        <InputRow label="CITY" instruction="(max 30 characters a-z and A-Z)" />
        <InputRow label="PIN CODE" instruction="(6 digit number)" />
        <InputRow label="STATE" instruction="(max 30 characters a-z and A-Z)" />
        <InputRow label="COUNTRY" />

        {/* Table Sections */}
        <QualificationTable />

        {/* Courses and Buttons */}
        <CoursesApplied />
        <div style={{ textAlign: 'center' }}>
          <button type="submit" style={{ padding: '5px 15px', marginRight: '10px' }}>Submit</button>
          <button type="reset" style={{ padding: '5px 15px' }}>Reset</button>
        </div>
      </div>
    </div>
  );
}

export default App;