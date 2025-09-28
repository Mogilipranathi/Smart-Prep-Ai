CREATE TABLE question_papers (
    id SERIAL PRIMARY KEY,
    subject VARCHAR(255),
    branch VARCHAR(255),
    semester INTEGER,
    year INTEGER,
    file_url TEXT
);