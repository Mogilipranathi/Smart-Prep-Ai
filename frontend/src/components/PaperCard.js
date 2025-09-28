import React from 'react';

const PaperCard = ({ title, subject, year }) => {
  return (
    <div className="card m-2 p-3">
      <h5>{title}</h5>
      <p>Subject: {subject}</p>
      <p>Year: {year}</p>
    </div>
  );
};

export default PaperCard;
