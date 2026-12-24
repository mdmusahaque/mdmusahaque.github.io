/* =====================================================================
   EDIT THIS FILE TO UPDATE YOUR PORTFOLIO
   Everything on the site (counters, charts, publication list, skills,
   timeline...) is generated from the data below. Add a paper here and
   the "Publications" counter, the per-year chart and the focus radar
   all update automatically.
   ===================================================================== */
window.PORTFOLIO = {
  name: "Md Musa Haque",
  email: "haque.36@wright.edu",
  location: "Los Angeles, California, USA",
  roles: [
    "Artificial Intelligence Researcher",
    "Machine Learning & Neural Networks",
    "AI in Healthcare",
    "Robotics & Exoskeleton Systems",
    "Data Science & Knowledge Engineering",
    "Internet of Things (IoT)",
    "PhD Student, Computer Science & Engineering"
  ],
  focus: ["Artificial Intelligence", "Machine Learning", "Neural Networks", "AI in Healthcare", "Robotics", "Data Science", "Knowledge Engineering", "Internet of Things (IoT)"],

  /* ---------- Profile links (top of page) ---------- */
  links: [
    { id: "scholar",  label: "Google Scholar", url: "https://scholar.google.com/citations?user=ogv4OrIAAAAJ&hl=en", color: "#4285F4" },
    { id: "orcid",    label: "ORCID",          url: "https://orcid.org/0009-0001-0872-6581", color: "#A6CE39" },
    { id: "wos",      label: "Web of Science", url: "https://www.webofscience.com/wos/author/record/QBA-8537-2026", color: "#9B5CF6" },
    { id: "rg",       label: "ResearchGate",   url: "https://www.researchgate.net/profile/Md_Musa_Haque", color: "#00CCBB" },
    { id: "linkedin", label: "LinkedIn",       url: "https://www.linkedin.com/in/mmhaque-ds", color: "#0A66C2" }
  ],

  cvFile: "assets/Md_Musa_Haque_CV.pdf",

  /* ---------- Live citation lookup ----------
     Citations are fetched live from OpenAlex using your ORCID every time
     the page opens (cached for 12 h). Google Scholar has no public API, so
     if you want to show the exact Scholar number, type it in
     citationsManual (leave null to use the live value).                  */
  orcid: "0009-0001-0872-6581",
  citationsManual: null,

  /* ---------- Education ---------- */
  education: [
    { school: "Wright State University", place: "Dayton, Ohio, USA", degree: "PhD, Computer Science & Engineering", when: "In progress", note: "" },
    { school: "International American University", place: "Los Angeles, California, USA", degree: "Master in Management Information System", when: "Graduated March 2025", note: "CGPA 3.13 / 4.00" },
    { school: "Hebei University of Technology", place: "Hongqiao, Tianjin, China", degree: "B.Eng. in Mechatronics Engineering", when: "Graduated July 2023", note: "CGPA 3.61 / 4.00" }
  ],

  /* ---------- Skills ---------- */
  skills: [
    { group: "Programming", icon: "{ }", items: ["Python", "C", "C++", "JavaScript", "HTML", "CSS", "SAS", "R"] },
    { group: "Machine Learning & Deep Learning", icon: "AI", items: ["TensorFlow", "CNN", "Scikit-Learn", "NumPy", "Pandas", "AutoML", "MLflow", "Model Registry", "Feature Store", "Image Classification", "Matplotlib", "Seaborn"] },
    { group: "Data Analysis & Visualization", icon: "▤", items: ["Power BI", "Tableau", "Looker", "Plotly", "Jupyter Notebook", "MATLAB", "MS Excel", "MS Office"] },
    { group: "Big Data & Databases", icon: "DB", items: ["Hadoop", "Spark", "Kafka", "Snowflake", "BigQuery", "Databricks", "Data Lake", "MySQL", "SQL", "T-SQL", "SSIS"] },
    { group: "Cloud, Schedulers & Dashboards", icon: "☁", items: ["AWS S3", "AWS EMR", "AWS Glue", "AWS Lambda", "Airflow", "Grafana", "Kibana", "Data Studio", "Datadog"] },
    { group: "Robotics & Electronics", icon: "⚙", items: ["Robotics", "Sensors", "Actuators", "Motors", "Instrumentation", "Embedded Systems"] },
    { group: "Automation & Control", icon: "◎", items: ["PLC", "HMI", "SCADA", "PID", "Control Systems", "Industrial Automation"] },
    { group: "Modeling & Simulation", icon: "∿", items: ["MATLAB", "Simulink", "ANSYS", "System Modeling & Simulation"] },
    { group: "Mechanical Design", icon: "△", items: ["SolidWorks", "CATIA", "AutoCAD", "2D/3D CAD", "Machine Design", "GD&T"] },
    { group: "Manufacturing", icon: "▣", items: ["CNC", "Manufacturing Processes", "Hydraulics", "Pneumatics", "Industrial Equipment"] },
    { group: "Version Control & Project Tools", icon: "⎇", items: ["Git", "GitHub", "SVN", "Jira"] }
  ],

  /* ---------- Projects ---------- */
  projects: [
    {
      title: "Human Lower-Limb Exoskeleton Robot",
      kind: "Graduation project & thesis",
      when: "July 2022 – July 2023",
      desc: "Individual graduation project and thesis on a wearable lower-limb exoskeleton robot, bringing together mechanical design, sensing, actuation and control. Supervised by Dr. Li Junqiang at Hebei University of Technology.",
      tags: ["Robotics", "Mechatronics", "Control Systems"],
      featured: true
    },
    {
      title: "Explainable CNN for Brain Tumor Detection",
      kind: "Research project",
      when: "2026",
      desc: "A lightweight convolutional neural network for brain tumor detection from MRI, with Grad-CAM explanations and visual analytics for transparent clinical review.",
      tags: ["Deep Learning", "Explainable AI", "Medical Imaging"],
      pub: "Lightweight explainable CNN for brain tumor detection from MRI with Grad-CAM and visual analytics"
    },
    {
      title: "Explainable Mortality-Risk Prediction for Liver Cirrhosis",
      kind: "Research project",
      when: "2025",
      desc: "An explainable machine learning framework that predicts mortality risk for liver cirrhosis patients in the U.S. healthcare system.",
      tags: ["Healthcare AI", "Explainable ML", "Risk Prediction"],
      pub: "An Explainable Machine Learning Framework for Mortality Risk Prediction of Liver Cirrhosis Patients in the US Healthcare System"
    },
    {
      title: "Improved YOLOv8n for Crayfish Body Features",
      kind: "Research project",
      when: "2024",
      desc: "Object-recognition work that improves the YOLOv8n loss function to identify crayfish body features more accurately.",
      tags: ["Computer Vision", "YOLOv8", "Neural Networks"],
      pub: "The Identification Algorithm of Crayfish Body Features Based on the Improved YOLOv8n Loss Function"
    },
    {
      title: "Predictive Models for Disease & Mental Health",
      kind: "Research series",
      when: "2023 – 2025",
      desc: "A series of data-driven studies on hospital readmission, diabetes management, Parkinson's disease, esophageal cancer, anxiety and depression, and cancer drug sensitivity from genomic data.",
      tags: ["Healthcare AI", "Predictive Analytics", "Personalized Medicine"],
      pub: "Predictive Modeling for Diabetes Management in the USA: A Data-Driven Approach"
    },
    {
      title: "Healthcare Analytics Dashboards",
      kind: "Industry project",
      when: "July 2025 – July 2026",
      desc: "Predictive analytics models and visualization dashboards over health-related datasets at Taskimpetus Inc., built with GDPR and HIPAA compliance in mind.",
      tags: ["Data Science", "Dashboards", "HIPAA / GDPR"]
    }
  ],

  /* ---------- Work experience ---------- */
  experience: [
    {
      org: "Taskimpetus Inc.", role: "Data Analyst", when: "July 2025 – July 2026",
      points: [
        "Analyzed health-related datasets using AI and machine learning.",
        "Developed predictive analytics models and data visualization dashboards.",
        "Performed data cleaning, preprocessing and statistical analysis.",
        "Collaborated with teams to integrate analytics into decision-making.",
        "Ensured compliance with data privacy regulations (GDPR, HIPAA).",
        "Provided insights and recommendations to optimize business strategies."
      ]
    },
    {
      org: "Oushangyuan Process and Equipment Intelligent Co.", role: "Mechanical Engineer", when: "July 2022 – July 2023",
      points: [
        "Conducted 2D/3D mechanical design reviews for large-scale EPC projects.",
        "Collaborated with R&D, manufacturing teams and international clients.",
        "Supported equipment selection, process design and engineering solutions.",
        "Worked with ion exchange and continuous chromatography systems.",
        "Gained experience with evaporators and automated control platforms.",
        "Supported engineering projects in fermentation and corn processing."
      ]
    }
  ],

  /* ---------- Academic service ---------- */
  editorialBoards: [
    "Journal of Healthcare Quality and Safety",
    "Journal of Medical and Health Studies"
  ],
  /* count = number of peer-review certificates for that journal */
  peerReviews: [
    { journal: "Journal of Healthcare Quality and Safety", count: 6 },
    { journal: "IAES International Journal of Robotics and Automation", count: 4 },
    { journal: "Journal of Medical and Health Studies", count: 3 },
    { journal: "International Journal of Electrical and Computer Engineering", count: 4 },
    { journal: "British Journal of Nursing Studies", count: 2 },
    { journal: "Institute of Advance Engineering and Science", count: 2 },
    { journal: "Engineering, Technology and Applied Science Research (ETASR)", count: 2 },
    { journal: "Journal of Engineering Research and Sciences (GENRS)", count: 1 },
    { journal: "Frontiers in Computer Science and Artificial Intelligence", count: 1 },
    { journal: "Journal of Global Research and Innovation", count: 1 },
    { journal: "Indonesian Journal of Electrical Engineering and Informatics", count: 1 }
  ],
  awards: [
    {
      title: "Best Paper Award, IEEE",
      detail: "IEEE International Conference on Interdisciplinary Approaches in Technology and Management for Social Innovation (IATMSI-2022)",
      paper: "Exploiting the Phenomenon of Performance Degradation Distribution for Reliability Evaluation of Aerospace Engines"
    }
  ],

  /* ---------- Publications ----------
     url    = link opened when a visitor clicks the title
     source = "publisher" (original journal site) or "researchgate"
              (used when the publisher page could not be confirmed)
     Replace any ResearchGate url with the journal / DOI link when you have it.   */
  publications: [
    { title: "Lightweight explainable CNN for brain tumor detection from MRI with Grad-CAM and visual analytics", venue: "TELKOMNIKA", year: 2026, month: "Dec", tags: ["Healthcare", "Deep Learning"], source: "researchgate",
      url: "https://www.researchgate.net/publication/418575516_Lightweight_explainable_CNN_for_brain_tumor_detection_from_MRI_with_grad-CAM_and_visual_analytics" },
    { title: "A Review of Machine Learning Approaches for Optimizing Hybrid Renewable Energy Systems (HRES) in Decentralized Smart Grids: Enhancing Energy Efficiency and Grid Stability", venue: "Iranian Journal of Science and Technology, Transactions of Electrical Engineering", year: 2025, month: "Oct", tags: ["Machine Learning", "Energy"], source: "researchgate",
      url: "https://www.researchgate.net/publication/396827964_A_Review_of_Machine_Learning_Approaches_for_Optimizing_Hybrid_Renewable_Energy_Systems_HRES_in_Decentralized_Smart_Grids_Enhancing_Energy_Efficiency_and_Grid_Stability" },
    { title: "An Explainable Machine Learning Framework for Mortality Risk Prediction of Liver Cirrhosis Patients in the US Healthcare System", venue: "Frontiers in Computer Science and Artificial Intelligence", year: 2025, month: "Apr", tags: ["Healthcare", "Machine Learning"], source: "publisher",
      url: "https://al-kindipublisher.com/index.php/fcsai/article/view/12148" },
    { title: "Enhancing Patient Outcomes with AI: Early Detection of Esophageal Cancer in the USA", venue: "Journal of Medical and Health Studies", year: 2025, month: "Jan", tags: ["Healthcare", "Machine Learning"], source: "publisher",
      url: "https://al-kindipublisher.com/index.php/jmhs/article/view/8583" },
    { title: "Predictive Modeling for Diabetes Management in the USA: A Data-Driven Approach", venue: "Journal of Medical and Health Studies", year: 2024, month: "Dec", tags: ["Healthcare", "Data Science"], source: "publisher",
      url: "https://al-kindipublisher.com/index.php/jmhs/article/view/8521" },
    { title: "Cancer Drug Sensitivity Through Genomic Data: Integrating Insights for Personalized Medicine in the USA Healthcare System", venue: "The American Journal of Medical Sciences and Pharmaceutical Research", year: 2024, month: "Dec", tags: ["Healthcare", "Data Science"], source: "researchgate",
      url: "https://www.researchgate.net/publication/406944649_CANCER_DRUG_SENSITIVITY_THROUGH_GENOMIC_DATA_INTEGRATING_INSIGHTS_FOR_PERSONALIZED_MEDICINE_IN_THE_USA_HEALTHCARE_SYSTEM" },
    { title: "Predictive Modeling and Early Detection of Parkinson's Disease Using Machine Learning", venue: "Journal of Medical and Health Studies", year: 2024, month: "Nov", tags: ["Healthcare", "Machine Learning"], source: "publisher",
      url: "https://al-kindipublisher.com/index.php/jmhs/article/view/8241" },
    { title: "Research on Investment Efficiency of \"The Belt and Road\" National Infrastructure PPP Projects", venue: "European Journal of Theoretical and Applied Sciences", year: 2024, month: "Nov", tags: ["Data Science"], source: "researchgate",
      url: "https://www.researchgate.net/publication/385644033_Research_on_Investment_Efficiency_of_The_Belt_and_Road_National_Infrastructure_PPP_Projects" },
    { title: "Predicting and Monitoring Anxiety and Depression: Advanced Machine Learning Techniques for Mental Health Analysis", venue: "British Journal of Nursing Studies", year: 2024, month: "Oct", tags: ["Healthcare", "Machine Learning"], source: "publisher",
      url: "https://al-kindipublisher.com/index.php/bjns/article/view/8143" },
    { title: "The Identification Algorithm of Crayfish Body Features Based on the Improved YOLOv8n Loss Function", venue: "International Journal of Engineering and Advanced Technology Studies", year: 2024, month: "Apr", tags: ["Deep Learning", "Computer Vision"], source: "publisher",
      url: "https://eajournals.org/ijeats/vol12-issue-4-2024/the-identification-algorithm-of-crayfish-body-features-based-on-the-improved-yolov8n-loss-function/" },
    { title: "IoT Complexity: Security, Vulnerabilities and Risks", venue: "European Journal of Electrical Engineering and Computer Science", year: 2024, month: "Jan", tags: ["IoT", "Security"], source: "researchgate",
      url: "https://www.researchgate.net/publication/377623857_IoT_Complexity_Security_Vulnerabilities_and_Risks" },
    { title: "Advancing Healthcare Outcomes with AI: Predicting Hospital Readmissions in the USA", venue: "Journal of Medical and Health Studies", year: 2023, month: "Sep", tags: ["Healthcare", "Machine Learning"], source: "publisher",
      url: "https://www.al-kindipublisher.com/index.php/jmhs/article/view/8551" },
    { title: "Artificial Intelligence's Significance in Space Research", venue: "Research", year: 2023, month: "May", tags: ["Artificial Intelligence", "Aerospace"], source: "researchgate",
      url: "https://www.researchgate.net/publication/371306896_Artificial_Intelligence's_Significance_in_Space_Research" },
    { title: "Retroactive about Robotics Application with Artificial Intelligence toward the Global Pandemic Scenario", venue: "European Journal of Electrical Engineering and Computer Science", year: 2023, month: "Apr", tags: ["Robotics", "Artificial Intelligence"], source: "researchgate",
      url: "https://www.researchgate.net/publication/369811788_Retroactive_about_Robotics_Application_with_Artificial_Intelligence_toward_the_Global_Pandemic_Scenario" },
    { title: "Towards the Wearable Cardiorespiratory Sensors for Aerospace Applications", venue: "Research", year: 2023, month: "Jan", tags: ["Robotics", "Aerospace", "Healthcare"], source: "researchgate",
      url: "https://www.researchgate.net/publication/371306779_Towards_the_Wearable_Cardiorespiratory_Sensors_for_Aerospace_Applications" },
    { title: "Reliability evaluation of aerospace engines based on performance degradation distribution", venue: "Conference paper · Best Paper Award, IEEE IATMSI-2022", year: 2022, month: "Dec", tags: ["Aerospace", "Reliability"], source: "researchgate",
      url: "https://www.researchgate.net/publication/371306776_Reliability_evaluation_of_aerospace_engines_based_on_performance_degradation_distribution" },
    { title: "Public Service Institutions Leading the Way With Innovative Clean Energy Solutions", venue: "Journal of Population Therapeutics and Clinical Pharmacology", year: 2022, month: "Nov", tags: ["Energy"], source: "publisher",
      url: "https://jptcp.com/index.php/jptcp/article/view/8473" }
  ],

  /* ---------- Research ideas ----------
     start / end are the planned window (YYYY-MM).
     impact / feasibility are indicative 1-10 scores used by the bubble chart; short = chart label. */
  ideas: [
    { id: "xai", title: "Explainable Multimodal AI for Early Disease Detection",
      summary: "Fuse imaging, clinical tables and genomic signals in one lightweight, explainable network (Grad-CAM, SHAP, counterfactuals) so clinicians can see why a model flags a patient.",
      builds: "Brain tumor CNN, esophageal cancer, Parkinson's, liver cirrhosis papers",
      tags: ["Healthcare AI", "Explainable AI", "Deep Learning"], start: "2027-01", end: "2027-09", impact: 9, feasibility: 8, short: "Explainable AI", color: "#22d3ee" },
    { id: "exo", title: "Learning-Based Adaptive Control for Lower-Limb Exoskeletons",
      summary: "Extend the exoskeleton thesis with reinforcement learning and human-in-the-loop adaptation so assistance personalizes to each wearer's gait, fatigue and intent.",
      builds: "Exoskeleton thesis, wearable-sensor and robotics papers",
      tags: ["Robotics", "Reinforcement Learning", "Rehabilitation"], start: "2027-03", end: "2028-03", impact: 9, feasibility: 5, short: "Exoskeleton Control", color: "#f472b6" },
    { id: "fed", title: "Privacy-Preserving Federated Learning for Clinical Data",
      summary: "Train shared predictive models across hospitals without moving patient records, using federated learning and differential privacy that respect HIPAA and GDPR.",
      builds: "Healthcare analytics work, HIPAA / GDPR compliance experience",
      tags: ["Federated Learning", "Privacy", "Healthcare AI"], start: "2027-06", end: "2028-02", impact: 8, feasibility: 7, short: "Federated Learning", color: "#a78bfa" },
    { id: "kg", title: "Knowledge-Graph Clinical Decision Support",
      summary: "Combine medical ontologies and a clinical knowledge graph with neural models for traceable, rule-aware recommendations: knowledge engineering meets deep learning.",
      builds: "Readmission, diabetes and mental-health prediction papers",
      tags: ["Knowledge Engineering", "Neurosymbolic AI", "Healthcare"], start: "2027-09", end: "2028-08", impact: 7, feasibility: 6, short: "Knowledge Graph", color: "#fbbf24" },
    { id: "rul", title: "Prognostics & Remaining-Useful-Life from Degradation Signals",
      summary: "Generalize the award-winning degradation-distribution reliability model to deep sequence models for wearables, robots and aerospace engines.",
      builds: "IEEE IATMSI-2022 Best Paper, aerospace and wearable-sensor papers",
      tags: ["Reliability", "Time Series", "Predictive Maintenance"], start: "2027-02", end: "2027-11", impact: 7, feasibility: 8, short: "Prognostics & RUL", color: "#34d399" }
  ]
};
