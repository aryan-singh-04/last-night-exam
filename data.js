const EXAM_DATA = {
  questionPapers: {
    label: "Question Papers",
    departments: [
      {
        id: "iot-dcsis",
        name: "IOT ( DCSIS )",
        description: "BCA, B.Sc. IT aur MCA programs",
        courses: [
          {
            id: "bca-normal",
            name: "BCA (Normal)",
            description: "1st Year, 2nd Year, 3rd Year (Semesters 1–6)",
            semesters: [
              { id: "sem-1", name: "Semester 1 (1st Year)", subjects: [] },
              { id: "sem-2", name: "Semester 2 (1st Year)", subjects: [] },
              { id: "sem-3", name: "Semester 3 (2nd Year)", subjects: [] },
              { id: "sem-4", name: "Semester 4 (2nd Year)", subjects: [] },
              { id: "sem-5", name: "Semester 5 (3rd Year)", subjects: [] },
              { id: "sem-6", name: "Semester 6 (3rd Year)", subjects: [] }
            ]
          },
          {
            id: "bca-ds-ai",
            name: "BCA DS+AI",
            description: "1st Year, 2nd Year, 3rd Year (Semesters 1–6)",
            semesters: [
              { id: "sem-1", name: "Semester 1 (1st Year)", subjects: [] },
              { id: "sem-2", name: "Semester 2 (1st Year)", subjects: [] },
              { id: "sem-3", name: "Semester 3 (2nd Year)", subjects: [] },
              { id: "sem-4", name: "Semester 4 (2nd Year)", subjects: [] },
              { id: "sem-5", name: "Semester 5 (3rd Year)", subjects: [] },
              { id: "sem-6", name: "Semester 6 (3rd Year)", subjects: [] }
            ]
          },
          {
            id: "bca-ai-ml",
            name: "BCA (AI+ML)",
            description: "1st Year, 2nd Year, 3rd Year (Semesters 1–6)",
            semesters: [
              { id: "sem-1", name: "Semester 1 (1st Year)", subjects: [] },
              { id: "sem-2", name: "Semester 2 (1st Year)", subjects: [] },
              { id: "sem-3", name: "Semester 3 (2nd Year)", subjects: [] },
              { id: "sem-4", name: "Semester 4 (2nd Year)", subjects: [] },
              { id: "sem-5", name: "Semester 5 (3rd Year)", subjects: [] },
              { id: "sem-6", name: "Semester 6 (3rd Year)", subjects: [] }
            ]
          },
          {
            id: "bca-cyber-security",
            name: "BCA ( Cyber Security )",
            description: "1st Year, 2nd Year, 3rd Year (Semesters 1–6)",
            semesters: [
              { id: "sem-1", name: "Semester 1 (1st Year)", subjects: [] },
              { id: "sem-2", name: "Semester 2 (1st Year)", subjects: [] },
              { id: "sem-3", name: "Semester 3 (2nd Year)", subjects: [] },
              { id: "sem-4", name: "Semester 4 (2nd Year)", subjects: [] },
              { id: "sem-5", name: "Semester 5 (3rd Year)", subjects: [] },
              { id: "sem-6", name: "Semester 6 (3rd Year)", subjects: [] }
            ]
          },
          {
            id: "bsc-it",
            name: "B.Sc. IT",
            description: "1st Year, 2nd Year, 3rd Year (Semesters 1–6)",
            semesters: [
              { id: "sem-1", name: "Semester 1 (1st Year)", subjects: [] },
              { id: "sem-2", name: "Semester 2 (1st Year)", subjects: [] },
              {
                id: "sem-3",
                name: "Semester 3 (2nd Year)",
                subjects: [
                  {
                    id: "oops-cpp",
                    name: "OOPs C++",
                    code: "BSCIT-301",
                    pdfs: []
                  },
                  {
                    id: "DBMS Dit1 set1 aryansingh",
                    name: "DBMS",
                    code: "UCS 3001",
                    pdfs: [
  {
    title: "DBMS Dit 1",
    tag: "Dit 1 • 2026",
    info: "Set 1-4 aryansingh ",
    viewUrl: "https://drive.google.com/file/d/1IiGTpw3jcmHGgx6fZ63ZBz2n4zXk4TnX/view?usp=drive_link/view",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1IiGTpw3jcmHGgx6fZ63ZBz2n4zXk4TnX"
  },
  {
    title: "DBMS Dit 2",
    tag: "Dit 2 • 2026",
    info: "Set 1-4 aryansingh ",
    viewUrl: "https://drive.google.com/file/d/1l-tXLrFbHgaTteSxHY0ab5GKXwTZDH2f/view?usp=drive_link/view",
    downloadUrl: "https://drive.google.com/uc?export=download&id=https://drive.google.com/file/d/1l-tXLrFbHgaTteSxHY0ab5GKXwTZDH2f"
  }
]
                  },
                  {
                    id: "ict",
                    name: "ICT",
                    code: "BSCIT-303",
                    pdfs: []
                  },
                  {
                    id: "fundamental-of-animation",
                    name: "Fundamental of animation",
                    code: "BSCIT-304",
                    pdfs: []
                  },
                  {
                    id: "digital-electronic",
                    name: "Digital Electronic",
                    code: "BSCIT-305",
                    pdfs: []
                  }
                ]
              },
              { id: "sem-4", name: "Semester 4 (2nd Year)", subjects: [] },
              { id: "sem-5", name: "Semester 5 (3rd Year)", subjects: [] },
              { id: "sem-6", name: "Semester 6 (3rd Year)", subjects: [] }
            ]
          },
          {
            id: "mca",
            name: "MCA",
            description: "1st Year, 2nd Year (4 Semesters)",
            semesters: [
              { id: "sem-1", name: "Semester 1 (1st Year)", subjects: [] },
              { id: "sem-2", name: "Semester 2 (1st Year)", subjects: [] },
              { id: "sem-3", name: "Semester 3 (2nd Year)", subjects: [] },
              { id: "sem-4", name: "Semester 4 (2nd Year)", subjects: [] }
            ]
          }
        ]
      }
    ]
  },

  importantTopics: {
    label: "Important Questions & Topics",
    departments: [
      {
        id: "iot-dcsis",
        name: "IOT ( DCSIS )",
        description: "BCA, B.Sc. IT aur MCA programs ke important questions & revision topics",
        courses: [
          {
            id: "bca-normal",
            name: "BCA (Normal)",
            description: "1st Year, 2nd Year, 3rd Year (Semesters 1–6)",
            semesters: [
              { id: "sem-1", name: "Semester 1 (1st Year)", subjects: [] },
              { id: "sem-2", name: "Semester 2 (1st Year)", subjects: [] },
              { id: "sem-3", name: "Semester 3 (2nd Year)", subjects: [] },
              { id: "sem-4", name: "Semester 4 (2nd Year)", subjects: [] },
              { id: "sem-5", name: "Semester 5 (3rd Year)", subjects: [] },
              { id: "sem-6", name: "Semester 6 (3rd Year)", subjects: [] }
            ]
          },
          {
            id: "bca-ds-ai",
            name: "BCA DS+AI",
            description: "1st Year, 2nd Year, 3rd Year (Semesters 1–6)",
            semesters: [
              { id: "sem-1", name: "Semester 1 (1st Year)", subjects: [] },
              { id: "sem-2", name: "Semester 2 (1st Year)", subjects: [] },
              { id: "sem-3", name: "Semester 3 (2nd Year)", subjects: [] },
              { id: "sem-4", name: "Semester 4 (2nd Year)", subjects: [] },
              { id: "sem-5", name: "Semester 5 (3rd Year)", subjects: [] },
              { id: "sem-6", name: "Semester 6 (3rd Year)", subjects: [] }
            ]
          },
          {
            id: "bca-ai-ml",
            name: "BCA (AI+ML)",
            description: "1st Year, 2nd Year, 3rd Year (Semesters 1–6)",
            semesters: [
              { id: "sem-1", name: "Semester 1 (1st Year)", subjects: [] },
              { id: "sem-2", name: "Semester 2 (1st Year)", subjects: [] },
              { id: "sem-3", name: "Semester 3 (2nd Year)", subjects: [] },
              { id: "sem-4", name: "Semester 4 (2nd Year)", subjects: [] },
              { id: "sem-5", name: "Semester 5 (3rd Year)", subjects: [] },
              { id: "sem-6", name: "Semester 6 (3rd Year)", subjects: [] }
            ]
          },
          {
            id: "bca-cyber-security",
            name: "BCA ( Cyber Security )",
            description: "1st Year, 2nd Year, 3rd Year (Semesters 1–6)",
            semesters: [
              { id: "sem-1", name: "Semester 1 (1st Year)", subjects: [] },
              { id: "sem-2", name: "Semester 2 (1st Year)", subjects: [] },
              { id: "sem-3", name: "Semester 3 (2nd Year)", subjects: [] },
              { id: "sem-4", name: "Semester 4 (2nd Year)", subjects: [] },
              { id: "sem-5", name: "Semester 5 (3rd Year)", subjects: [] },
              { id: "sem-6", name: "Semester 6 (3rd Year)", subjects: [] }
            ]
          },
          {
            id: "bsc-it",
            name: "B.Sc. IT",
            description: "1st Year, 2nd Year, 3rd Year (Semesters 1–6)",
            semesters: [
              { id: "sem-1", name: "Semester 1 (1st Year)", subjects: [] },
              { id: "sem-2", name: "Semester 2 (1st Year)", subjects: [] },
              {
                id: "sem-3",
                name: "Semester 3 (2nd Year)",
                subjects: [
                  {
                    id: "oops-cpp",
                    name: "OOPs C++",
                    code: "BSCIT-301",
                    pdfs: []
                  },
                  {
                    id: "dbms",
                    name: "DBMS",
                    code: "BSCIT-302",
                    pdfs: []
                  },
                  {
                    id: "ict",
                    name: "ICT",
                    code: "BSCIT-303",
                    pdfs: []
                  },
                  {
                    id: "fundamental-of-animation",
                    name: "Fundamental of animation",
                    code: "BSCIT-304",
                    pdfs: []
                  },
                  {
                    id: "digital-electronic",
                    name: "Digital Electronic",
                    code: "BSCIT-305",
                    pdfs: []
                  }
                ]
              },
              { id: "sem-4", name: "Semester 4 (2nd Year)", subjects: [] },
              { id: "sem-5", name: "Semester 5 (3rd Year)", subjects: [] },
              { id: "sem-6", name: "Semester 6 (3rd Year)", subjects: [] }
            ]
          },
          {
            id: "mca",
            name: "MCA",
            description: "1st Year, 2nd Year (4 Semesters)",
            semesters: [
              { id: "sem-1", name: "Semester 1 (1st Year)", subjects: [] },
              { id: "sem-2", name: "Semester 2 (1st Year)", subjects: [] },
              { id: "sem-3", name: "Semester 3 (2nd Year)", subjects: [] },
              { id: "sem-4", name: "Semester 4 (2nd Year)", subjects: [] }
            ]
          }
        ]
      }
    ]
  }
};