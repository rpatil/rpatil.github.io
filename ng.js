angular.module("profileApp", [])
.controller("HomeController", function($scope){

  $scope.year = new Date().getFullYear();

  $scope.profile = {
    profile: {
      full_name: "Rahul Patil",
      full_name_capitalize: "RAHUL PATIL",
      first_name: "RAHUL",
      last_name: "PATIL",
      profile_picture: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh9UjaKi7eN0O1PkedHH2aYwIcQoPc14KtIBymCD-w50EvNWbhHW6Ih0oOpLQnH5kRQxB-GoL5tDR_3EgDlKLI1mvQxaDb2c09Vj2HhwJ13cqZyv4pB28r55Q7zm8WHxMVrAJyaPtesrapLUMkttr-X7i6kE31NyWLKlRQN-Hwjg3KsJ9fzSco5n4pzqAep/s1600/rahul-cv-logo-photoaidcom-cropped.jpg",
      company: "Comviva Technologies",
      location: "Gurgaon, India",
      position: "VP Engineering",
      education: "IIM, Indore",
      short_desc: "Turning complex FinTech challenges into scalable products.",
      company_logo: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjo3hCZLXVTvD1qzLk1RfrCM1pjR8C56NtSITYKN0nXh_X7zTF3so67iXkHrPtD2zp5ug242Womp0rP0NkhI09CkfK1IsVcxr_UF-kdzd7maXIZxostEr43btXdCFzGQfo9Pua4I5Mbf4tKlztAPG4bSNOWk99b_qZn7JYgcLZZWKaQRdLcfk_CZo2HvDy_/s1600/comviva-logo-removebg-preview.png"
    },

    socialLinks: [
      { icon:"bi-linkedin", name: "LinkedIn", title: "@imrahulpatil", url:"https://www.linkedin.com/in/imrahulpatil/", color:"#0a66c2" },
      { icon:"bi-stack-overflow", name: "StackOverflow", title: "@rahulonrails", url:"https://stackoverflow.com/users/386455/rahulonrails", color:"#1da1f2" },
      { icon:"bi-github", name: "GitHub", title: "@rpatil", url:"https://github.com/rpatil", color:"#0a66c2" },
      { icon:"bi-medium", name: "Medium", title: "@rahulonrails", url:"https://medium.com/@rahulonrails", color:"#0a66c2" },
    ],

    about: {
      shortBio: "Accomplished technology executive with over a decade of engineering experience, currently serving as VP Engineering at Yabx. Expert in building and leading highperforming teams and managing major revenue generating loan markets. Skilled in product development, process improvement & delivering customer centric solutions for impactful business growth. Demonstrates excellent inter-personal and analytical skills, with proven success in driving results across simultaneous projects.",
      tags: ["Leadership","FinTech","AngularJS","Architecture"]
    },

    workExperience: [
      {
        "companyName": "YABX (Comviva)",
        "position": "VP Engineering",
        "duration": "July 2022 – Present",
        "location": "Gurgaon, Haryana",
        "job_type": "Full-Time",
        "shortDescription": "Leading engineering and product teams across major revenue markets. Managing loan platforms with 90%+ customer adoption. Driving product development, process improvement, and cross-functional delivery to enhance customer experience.",
        "logo": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhxbknNNgn_mcXmNfnz6HRxwTBsdJifLNQHi1j24rPViXFRUMlZDt34kejHI-yL_u0fwReZLN-a0STYdIPrHi76PRKuNMO_k5tjsMipJkcW13UDeHWWe3HfME7usg36ngoX9-TmFqDjt0uhF0t1EENDxF_rJ_7zj2v9bmtDype7l_fNRTobv2nY-pUpGmUI/s1600/yabx-logo.jpeg",
        "work": [
          "Collaborated across 4 geographies (Uganda, Tanzania, Zambia, Malawi), scaling monthly disbursals from $0.5M to $7.9M in ~1.5 years.",
          "Set up and automated daily wallet top-up and auto-debit tracking, enabling proactive monitoring of loan repayment performance.",
          "Improved overall auto-debit efficiency from 56% to 90% through automation and performance insights for product and telco partners.",
          "Built and automated an end-to-end transactional reconciliation process to support customer experience, audits, and billing.",
          "Gathered requirements, built dashboards, and delivered root-cause analysis & insights to stakeholders using data analytics.",
          "Partnered with CXOs to define and deliver daily/weekly performance metric reports (NPA, disbursement, repayment, etc.)."
        ],
      },
      {
        "companyName": "Intersoft Data Labs Pvt. Ltd.",
        "position": "Technical Specialist",
        "duration": "Dec 2018 – July 2022",
        "location": "Gurgaon, Haryana",
        "job_type": "Full-Time",
        "shortDescription": "Developed and maintained multi-app backend systems for e-commerce platforms. Specialized in Ruby on Rails development, promotional app builds, and high-business-logic backend systems with optimized code quality.",
        "logo": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjRVxw3IcM9fcw8RsUor9yvxsoxqO9jVt09u7Z1vthwJK4xLCFMmddgpw-lvhpeZ6rI-UsKuoFXyCqc82m1VaEjgPL-vhkj5tcO5qCbtgIWbHOJ2UPQpLUHmrIBcY76ehLyX0ttMZb52K2QkihyphenhyphenINtBpGJosUnv9FQ-W4uqv-3XQQC6t15aaw45iHlXHE8z/s1600/intersoft-logo.jpeg"
      },
      {
        "companyName": "GMO GlobalSign Pvt. Ltd.",
        "position": "ROR Lead Engineer",
        "duration": "Dec 2016 – Oct 2018",
        "location": "Delhi",
        "job_type": "Full-Time",
        "shortDescription": "Led development of cloud identity management portals using Ruby on Rails and PostgreSQL. Delivered scalable IDaaS solutions, designed authentication portals, and coordinated multi-location engineering teams.",
        "logo": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhiYzFa-c5szpjWG2XlTXqAv394a9gEn097zz6g7yFswZR4i-JNeti-Jalg6XEjl2ZKl7QtPCSI0NtVZ2PwLySNYlM399YdHs6k8KMBDT378siO7fqKCRLfzZcWO-tbVStrwwyilBMqzEj0GlRwoYF3drePTjvu8Ug0f_fsZajzKZxGHFURChL5T0_pYxyL/s1600/gmo-logo.jpeg"
      },
      {
        "companyName": "U2opia Mobile Pvt. Ltd.",
        "position": "ROR Lead Engineer",
        "duration": "Mar 2016 – Nov 2016",
        "location": "Gurgaon, Haryana",
        "job_type": "Full-Time",
        "shortDescription": "Developed scalable web app store and data service portals for Android apps using Ruby on Rails and MongoDB. Built Apps2u and Fonepass platforms with rich interactive UI using AngularJS and jQuery.",
        "logo": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhy2lgfCe1UKcvQ8P9MeBhyKFQ-uMG02LoFVtbYQtiQJW0tULzs9edpWAJeGe2zQ2r0QHTgakNf_-FVyJcvs-0CGjn9VCkb_sylxKuK3jD7DnNCz-N2SgeJMl7fasaTvXWxYlfj9VF-u_Wq_qPCTktXsYsHtigVuOVTmM4ECd11wvzhd65fWvHU8ieUwM0h/s1600/u2opia-logo.png"
      },
      {
        "companyName": "Plumslice Labs Pvt. Ltd.",
        "position": "ROR Team Lead",
        "duration": "Feb 2015 – Mar 2016",
        "location": "Gurgaon, Haryana",
        "job_type": "Full-Time",
        "shortDescription": "Led a team developing big-data-driven customer sentiment analysis tools. Built mobile and web portals for product research, customer feedback, and data visualization using HighCharts and AngularJS.",
        "logo": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgXo-9W3llr7IYGUjG_tZbhbtjFVR3r8T0JZXdM3pXAghrd4wg84LbngGyqEH4MZH0VoEdN3UacCEMRwDKJiYE96p4u5SuAC4NdTeHd1kmfjrGCla7Z3PPKgRo09bBigZ8UqZQEXGGKhWalUYppQ2YBh1GSbyhANuIK9PS-5pjUB1NgpbtBRroCRQjQ2lJx/s1600/plumslice-logo.png"
      },
      {
        "companyName": "Cybage Software Pvt. Ltd.",
        "position": "Software Engineer",
        "duration": "July 2013 – Feb 2015",
        "location": "Pune, MH",
        "job_type": "Full-Time",
        "shortDescription": "Developed health information management systems for clinical trials using Ruby on Rails. Worked on US client projects, delivering secure, high-quality healthcare data applications.",
        "logo": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiTZT4WntQFias5QljNu6bwaK1kGLSEhOyGWLJWGAhshPaLy9_NmXm2fO7qQaAdxfR5C9Q8UUw7ZIP7fkMpzBThHAhZulf27D-RpMXAH57VUHIfvNpRYwFujYwQ2EkV2tf-6FtlrHQ8hyphenhyphenX4dwNN35gM96PyfQvkLep6vb87B9QH9cHLVCKi3SHVDcRAJnkP/s1600/cybage-logo.png"
      },
      {
        "companyName": "Headfitted Solution Pvt. Ltd.",
        "position": "Software Engineer",
        "duration": "Feb 2011 – July 2013",
        "location": "Pune, MH",
        "job_type": "Full-Time",
        "shortDescription": "Worked on web-based software development projects, contributing to application development, maintenance, and delivery.",
        "logo": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjoGf1zNj2Mb1Me8Z4cGMNKVlpOVk5uW7frxT33SuNA9FIKFG6-DpoFmIF41VoljIu-WMewZkWZkxSsrkUbXj5pwtpyi0qhwQ-6A0c0tmHN2LFsi0hXRpqEvIic0hqC3mbZcjzAmYL70uvi8Pjc7NmCGQzrv8Q95EeKHHQICyXP8PPC3OBUq4saIncNefLo/s1600/headfitted-logo.jpeg"
      }
    ],
    education: [
      {
        institution: "Indian Institute of Management, Indore",
        degree: "Master of Management Studies (Ex-MBA)",
        duration: "2024 – 2026",
        description: "Executive management program focused on leadership, strategy, and business transformation.",
        logo: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjqMrK8QaBde7ilkAKFGRTzqF6ykOpCRFj-ZV40HfX07teKM6cCYE-O4WIDTPPc9poskVfGDSLjp3-XcagamITyPpbwqa_gV49QQj1mqVGftQag6qE6g4cFfGFa1E1EfP9FD_cF2PT4QZpadS_juS-NuU4X7pLPSXWB0aJ4iwo5MKcu4Eke2a0TQYLQSQkq/s1600/iim-logo.jpeg"
      },
      {
        institution: "DAVV, Indore",
        degree: "M.Sc. Computer Science",
        duration: "2006 – 2008",
        description: "Strong foundation in software engineering and system design (CGPA: 7.13).",
        logo: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhSRbMYov280e4sASGFpgtdEn7RSA9XeAe4f5YA87Q_m7KyljA98sh2pKFW5fHIIGjbAVA6VYBVQatqPD6L6cHlyFO7EjtkFB5dUMVnrBe3AuzKbdVSrbdT1p8Fh7OnBPUpK88CXIbCG3BLPVr4vGBd6KcKh1mBmrqg1isoCZbBKJcBBdqqwPmBmLTvtox-/s1600/davv-logo.png"
      }
    ],
    contact: [
      { title: "Email", value:"rpatil@hotmail.co.in", icon:"bi-envelope" },
    ],
    skills: [
      { name:"Leadership", level:72 },
      { name:"Management", level:65 },
      { name:"Execution", level:80 }
    ],
    technicalSkills: [
      {
        category: "PM Tools",
        items: ["JIRA", "Confluence"]
      },
      {
        category: "Methodologies",
        items: ["Agile (Scrum)", "Waterfall"]
      },
      {
        category: "Programming Languages",
        items: ["Ruby on Rails", "JavaScript", "ReactJS (Beginner)"]
      },
      {
        category: "Web Technologies",
        items: ["AngularJS 1.x", "HTML5", "CSS", "AJAX", "jQuery", "REST API"]
      },
      {
        category: "Databases",
        items: ["MySQL", "PostgreSQL", "MongoDB"]
      }
    ],
    technical: [
      { name:"Ruby on Rails", level:72 },
      { name:"ReactJS (Beginner)", level:80 },
      { name:"AngularJS 1.x", level:80 },
      { name:"HTML5, CSS", level:80 },
      { name:"JavaScript, jQuery", level:80 },
      { name:"MySQL", level:80 },
      { name:"PostgreSQL", level:80 },
      { name:"MongoDB", level:80 },
    ],

    tools: ["JIRA", "Confluence","Agile (Scrum)", "Waterfall","Git","REST API"
    ],

    coreCompetencies: [
      "Project Management",
      "Communication & Stakeholder Management",
      "Risk Management, Governance & Compliance",
      "Change Management",
      "Leadership & Team Management",
      "Technical & Domain Knowledge",
      "Problem Solving & Decision Making"
    ],

    certifications: {
      generativeAI: [
        "Databricks Academy – AI Agent Fundamentals",
        "Oracle Cloud Infrastructure 2025 – AI Foundations Associate",
        "Microsoft – Fundamental AI Concepts",
        "GSDC – Generative AI Foundation Certification",
        "Great Learning – Generative AI for Beginners"
      ],

      productManagement: [
        "Pendo – AI for Product Management",
        "Pendo – Product Management Basics Certification"
      ],

      technical: [
        "Udemy – Complete SDLC: Software Development Life Cycle (2024)",
        "Udemy – SOLID Principles: Software Architecture & Design",
        "Udemy – Cloud Computing Fundamentals",
        "Udemy – Docker Essentials & Containers",
        "Udemy – Introduction to Cloud Computing",
        "Udemy – SQL & PostgreSQL for Beginners",
        "DevTown – 7 Days Bootcamp on Web Development"
      ]
    },
    meta: {
      "title": "Rahul Patil – VP Engineering | FinTech & Product Leader",
      "description": "VP Engineering at YABX (Comviva) with expertise in FinTech, digital lending platforms, AngularJS, and scalable product engineering across India and global markets.",
      "keywords": "Rahul Patil, VP Engineering, FinTech Leader, Product Engineering, AngularJS, Digital Lending, YABX, Comviva"
    },
  };

  $scope.toBulletPoints = function(text) {
    if (!text) return [];
    return text.split('. ')
    .map(function(line) {
      return line.replace(/\.$/, '');
    });
  };
});
