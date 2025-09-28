const PaperList = ({ papers }) => (
    <div className="paper-list">
      <h3>Available Papers</h3>
      {papers.map((paper) => (
        <div key={paper.id} className="paper-item">
          <span>{paper.subject} ({paper.branch}, {paper.year})</span>
          <button>View</button>
        </div>
      ))}
    </div>
  );