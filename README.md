# AI Resume Ranking System
[Click here to access the Live Demo](https://roadmapai-kappa.vercel.app/)
## Overview

The AI Resume Ranking System is a machine learning application that automates the initial resume screening process. Instead of relying on simple keyword matching, the system uses Natural Language Processing (NLP) and Sentence Transformers to understand the semantic meaning of resumes and job descriptions.

It compares each resume with the provided job description and ranks candidates based on their relevance, helping recruiters identify the most suitable applicants quickly and efficiently.

---

## Features

* Upload multiple resumes (PDF format)
* Enter or upload a job description
* Semantic similarity matching using Sentence Transformers
* AI-powered candidate ranking
* Cosine similarity-based scoring
* Interactive Streamlit web interface
* Visualized ranking results
* Fast and scalable screening process

---

## Tech Stack

### Programming Language

* Python

### Libraries & Frameworks

* Streamlit
* Sentence Transformers
* Scikit-learn
* Pandas
* NumPy
* PyMuPDF (fitz)
* Matplotlib
* Plotly

### Machine Learning

* Natural Language Processing (NLP)
* Sentence Embeddings
* Semantic Similarity
* Cosine Similarity

---

## Project Structure

```text
AI-Resume-Ranking-System/
│
├── app.py
├── model.py
├── requirements.txt
├── README.md
├── models/
├── notebooks/
├── dataset/
├── resumes/
├── outputs/
└── assets/
```

---

## How It Works

1. Upload one or more resumes.
2. Enter the job description.
3. The system extracts text from resumes.
4. Sentence Transformer generates embeddings.
5. Cosine similarity is calculated between the job description and each resume.
6. Candidates are ranked according to similarity scores.
7. Results are displayed in an interactive dashboard.

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/AI-Resume-Ranking-System.git
```

Navigate to the project directory:

```bash
cd AI-Resume-Ranking-System
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the application:

```bash
streamlit run app.py
```

---

## Dataset

The project uses:

* Resume dataset
* Job description dataset
* Custom uploaded resumes for testing

---

## Future Enhancements

* Resume upload by candidates
* Integration with job portals
* AI-generated resume feedback
* Skill gap analysis
* Resume parsing improvements
* ATS compatibility score
* Multi-language support
* Recruiter dashboard
* Cloud deployment
* Recommendation system for suitable job roles

---

## Results

The system successfully ranks resumes based on semantic similarity rather than exact keyword matching, making candidate selection more accurate and reducing manual screening effort.

---

## Applications

* HR Recruitment
* Resume Screening
* Applicant Tracking Systems (ATS)
* Campus Placements
* Hiring Automation

---

## Author

**Sonakshi Kaushik**

B.Tech Computer Science Engineering (AI Specialization)

---

## License

This project is developed for educational and academic purposes.
