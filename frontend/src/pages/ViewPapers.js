import React, { useEffect, useState } from "react";

const ViewPapers = () => {
    const [questionPapers, setQuestionPapers] = useState([]);

    useEffect(() => {
        // Fetch question papers from backend
        fetch("http://localhost:5000/api/question-papers")
            .then((res) => res.json())
            .then((data) => setQuestionPapers(data))
            .catch((err) => console.error("Error fetching question papers:", err));
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Uploaded Question Papers</h1>
            {questionPapers.length === 0 ? (
                <p>No question papers available.</p>
            ) : (
                <ul className="space-y-3">
                    {questionPapers.map((paper) => (
                        <li key={paper._id} className="p-4 border rounded-lg shadow-md">
                            <h2 className="text-lg font-semibold">{paper.title}</h2>
                            <p><strong>Subject:</strong> {paper.subject}</p>
                            <p><strong>Semester:</strong> {paper.semester}</p>
                            <a href={paper.url} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                                View Paper
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default ViewPapers;
