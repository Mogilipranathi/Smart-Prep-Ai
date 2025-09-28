import React, { useState } from 'react';

const FilterPapers = () => {
  const [branch, setBranch] = useState('CSE');
  const [year, setYear] = useState('2nd Year');
  const [semester, setSemester] = useState('Odd');

  const handleFilter = () => {
    // Simulate filtering
    console.log(`Filtering by Branch: ${branch}, Year: ${year}, Semester: ${semester}`);
  };

  return (
    <div className="filter-container">
      <h2>Filter Papers</h2>
      <div className="form-group">
        <label>Branch:</label>
        <select value={branch} onChange={(e) => setBranch(e.target.value)}>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="CSM">CSM</option>
          <option value="CSD">CSD</option>
        </select>
      </div>
      <div className="form-group">
        <label>Year:</label>
        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
        </select>
      </div>
      <div className="form-group">
        <label>Semester:</label>
        <select value={semester} onChange={(e) => setSemester(e.target.value)}>
          <option value="Odd">Odd</option>
          <option value="Even">Even</option>
        </select>
      </div>
      <button onClick={handleFilter}>Apply Filter</button>
    </div>
  );
};

export default FilterPapers;