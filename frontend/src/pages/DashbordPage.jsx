const DashboardPage = () => (
    <div>
      <Navbar />
      <UploadPaper />
      <FilterPapers onFilter={(filters) => fetchPapers(filters)} />
      <PaperList papers={papers} />
    </div>
  );