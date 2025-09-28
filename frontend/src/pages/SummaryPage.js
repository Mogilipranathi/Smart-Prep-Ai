import React from 'react';
import SummaryComponent from '../components/ViewSummaries';

const SummaryPage = () => {
    const pdfName = "1740994354127-Automata_Teory_and_Compiler_Design"; // Change dynamically if needed

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-2xl font-bold">📄 Question Paper Summary</h1>
            <SummaryComponent pdfName={pdfName} />
        </div>
    );
};

export default SummaryPage;
