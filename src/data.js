import degree from "./Assets/Degree.png";
import transcript from "./Assets/Transcript.png";
import president from "./Assets/presidents.jpeg";
import participation from "./Assets/participation.jpeg";
import hanuman from "./Assets/hanuman.jpeg";
import njamboree from "./Assets/njamboree.jpeg";
import character from "./Assets/character.jpeg";
import p2 from "./Assets/p2.png";
import s1 from "./Assets/s1.jpeg";
import s2 from "./Assets/s2.jpg";
import s3 from "./Assets/s3.jpg";
import L1 from "./Assets/L1.jpeg";
import L3 from "./Assets/L3.jpeg";
import L4 from "./Assets/L4.jpeg";
import T1 from "./Assets/T1.jpeg";
import T2 from "./Assets/T2.jpg";
import T3 from "./Assets/T3.jpeg";

// Moments photos: import them here, e.g.
// import grad from "./Assets/graduation.jpg";
// then set  src: grad  on the matching item below. Items without src show an "Add photo" placeholder.


export const NAV = [["about","About"],["research","Publications"],["projects","Research"],["academic","Academic"],["professional","Professional"],["community","Non-academic"],["skills","Skills"], ["moments","Moments"]];

export const SLIDES_ACADEMIC = [
  { t: "Graduation day", d: "First Class Honours, BSc (Hons) Computer Science, IIT and University of Westminster." },
  { t: "University life", d: "Lectures, teamwork and final-year project moments." },
  { t: "Final-year project", d: "Presenting research and technical work." },
  { t: "School years", d: "Achievements, prefect roles and school activities." },
  { t: "Academic awards", d: "Certificates and recognition along the way." },
];
export const SLIDES_COMMUNITY = [
  { t: "President Scout", d: "Leading a scout troop: camps, community projects and awards." },
  { t: "Scout camps", d: "Outdoor leadership and teamwork." },
  { t: "Rotaract", d: "Service projects and club leadership." },
  { t: "Leo Club", d: "Youth service and community involvement." },
  { t: "Volunteering", d: "Giving back to the communities I belong to." },
];
export const SLIDES_PRO = [
  { t: "At HCL Technologies", d: "Associate Software Engineer in IT support and incident management." },
  { t: "Team and achievements", d: "Recognition and key deliveries." },
  { t: "Teaching and mentoring", d: "Tutoring students and sharing what I know." },
  { t: "Certifications", d: "Professional learning and credentials." },
];

export const METRICS = [["2", "Citations", "doc"], ["1", "h-index", "cube"], ["0", "i10-index", "pulse"]];
export const SCHOLAR = "https://scholar.google.com/citations?user=4BUqG2cAAAAJ&hl=en";

export const PUBS = [
  // ["Full paper", "20XX", "EcoSort:", "[Conference name], [City, Country]", [["View publication", "#"], ["PDF", "#"]], "Paste the abstract here."],
  ["Full paper", "May 2026", "EcoSort: An Edge-Deployable Hybrid AI-IoT Framework with Decision Fusion for Automated Waste Sorting and Real-Time Bin Monitoring", "International Conference on Technology Innovations for Crisis Management (ICTICM 2026) - SLIIT (AIMS Research Center), Sri Lanka, and Massey University – Te Kunenga ki Pūrehuroa (CRISiSLab), New Zealand", [["View publication", "https://doi.org/10.54389/HZZJ2064", "pub"], ["PDF", "https://rda.sliit.lk/bitstreams/7fa5a9f3-5dd5-468e-96ef-2069a62e0fee/download", "pdf"], ["Watch Demo", "https://lnkd.in/p/gifzeFrD", "demo"]], "Abstract—Effective waste segregation remains a major challenge in urban environments because manual sorting, isolated sensor systems, and stand-alone vision models often fail to deliver the accuracy, integration, and operational visibility required for reliable deployment. This paper presents EcoSort, an edgedeployable hybrid AI-IoT framework that combines imagebased waste classification, sensor-assisted validation, decision fusion, automated sorting, and real-time bin monitoring within a single architecture. A MobileNetV3-based classifier performs lightweight visual recognition, while complementary sensor readings provide physical cues for validating ambiguous cases. The independent outputs are merged using a priority-based decision fusion layer that produces the final class label used to trigger the sorting actuator. The system is implemented as a lowcost prototype using embedded controllers, ultrasonic sensing, servo-based actuation, and a web dashboard for live fill-level visualization. In addition to end-to-end sorting, the monitoring layer generates threshold-based collection alerts when bin capacity approaches critical levels, improving operational responsiveness. The study contributes a unified design that addresses the fragmentation seen in prior waste management solutions, where classification, segregation, and monitoring are typically treated as separate subsystems. Prototype-level evaluation and implementation observations indicate that the hybrid pipeline improves classification dependability and sorting robustness compared with single-modality operation while remaining feasible for resource-constrained edge deployment. The proposed framework therefore offers a practical foundation for scalable, data-driven, and sustainable waste management in institutions and smart-city settings."],
  ["Abstract", "Feb 2026", " A Hybird AI-IoT Decision Fusion Framework for Intelligent Waste Classification, Automated Sorting, and Real-Time Monitoring", "International Conference on Artificial Intelligence in Multidisciplinary Applications (AIMDA 2026) - Multidisciplinary AI Research Centre, University of Peradeniya, Sri Lanka.", [["View publication", "https://www.aiconference.lk/downloads/Abstract-Book.pdf#page=13", "pub"], ["PDF", "https://www.researchgate.net/publication/404704634_EcoSort_A_HYBRID_AI-IOT_DECISION_FUSION_FRAMEWORK_FOR_INTELLIGENT_WASTE_CLASSIFICATION_AUTOMATED_SORTING_AND_REAL-TIME_MONITORING", "pdf"]], "Abstract—Effective waste segregation is a critical requirement for sustainable urban development, as improper waste classification reduces recycling efficiency, increases landfill dependency, and contributes to environmental degradation. Many existing waste management solutions rely on manual sorting, standalone sensor systems, or isolated machine learning models, and therefore lack the accuracy, integration, and real-time operation required for scalable deployment. This research presents a hybrid AI-IoT waste segregation and monitoring system that unifies vision-based classification, sensor-based detection, automated sorting, and continuous bin monitoring within a single framework. Waste items transported on a conveyor are first classified using a lightweight MobileNetV3 convolutional neural network based on captured image data, producing an initial multi-class prediction. Subsequently, a sensor-based detection stage independently evaluates the same waste item using physical measurements, such as object presence and related characteristics, to generate a sensor-level classification output. The outputs from the machine learning and sensor stages are then processed by a decision fusion module, which assigns priorities to each modality and derives a final classification decision used to control the automated sorting mechanism. This priority-based fusion process enables conflicts between visual and sensor-based outputs to be resolved, reducing incorrect actuation and improving sorting reliability. In parallel, an IoT-enabled monitoring layer employs ultrasonic sensing and a web-based dashboard to visualize bin fill levels, monitor system operation, and generate alerts to support optimized waste collection scheduling. Experimental evaluation indicates that the staged hybrid pipeline with decision fusion improves overall segregation reliability and operational efficiency compared to single-modality approaches, while remaining suitable for deployment on resource-constrained edge devices. Overall, the proposed solution provides a cost-effective, energy-efficient, and scalable framework for intelligent waste management, reducing manual dependency and supporting data-driven, environmentally responsible urban ecosystems."],
];

export const RESEARCH = [
  // ["2026", "Extended Research Project", "University of Westminster, UK", ["A Resource-Efficient Quantized AI and IoT Architecture for Smart Waste Management Supporting Sustainable Cities and Communities.", "Supervisor: [Name]"],],
  ["Sep 2025 – May 2026", "Bachelor's Thesis", "University of Westminster, UK", ["A Hybrid AI and IoT Decision Fusion Framework Unifying Intelligent Waste Classification, Automated Sorting, and Real-Time Monitoring for Smarter and Sustainable Waste Management.", "Supervisor: Ms. Ovini Seneviratne"]],
  ["Sep 2024 – Jan 2025", "AI Research Project", "University of Westminster, UK", ["Sensor-Assisted Computer Vision Intelligence for Accurate Waste Segregation.", "Supervisor: Ms. Ovini Seneviratne"]],
  ["Oct 2023 – Apr 2024", "Collaborative Research Project", "University of Westminster, UK", ["A Role-Based Digital Learning Platform for Competency Tracking, Addressing Instructor Shortages and Resource Gaps in Sri Lankan Scouting.", "Supervisor: Mr. Banuka Athuraliya"]],
];

export const EDU = [
  ["2021 – 2026", "Bachelor of Science (Hons) in Computer Science", "University of Westminster, UK",
    ["First Class Honours | GPA [3.89/4.00]", "360 Credits (180 ECTS)"],
    ["Cyber Security", "Applied AI", "Algorithms: Theory, Design and Implementation", "Software Development 1 & 2", "Database Systems", "Operational Research and Optimization", "Client-Server Architechture","Mathematics for Computing"],
    [{ l: "Degree Certificate", src: degree }, { l: "Transcript", src: transcript }],
  ],
  // ["20XX – 20XX", "Advanced Level", "St. Aloysius' College Galle, Sri Lanka",
  //   ["Physical Science Stream."],
  //   null,
  //   [{ l: "A/L results", src: alResults }],
  // ],
];

export const ACADEMIC_PROJECTS = [
  ["Lung Disease Prediction System", "", "Developed a CNN-based deep learning prototype to classify chest X-rays into COVID-19, tuberculosis, pneumonia, and normal categories, using image preprocessing, data augmentation, and class weighting to achieve over 90% accuracy.", ["Deep Learning","CNN" , "Good Health and Well-being"], [["GitHub Repository", "https://github.com/VikasithaSathsara/Lung-Disease-Prediction-System.git", "github"], ["Demo", "https://youtu.be/0LybQvS2bU8", "demo"]]],
  ["Game Map Pathfinding System", "", "Implemented the A* search algorithm in Java to find optimal paths through obstacle-filled grid maps. Evaluated algorithmic complexity using Big-O notation, exploring efficient pathfinding techniques relevant to intelligent navigation and smart mobility.", ["Algorithms & Optimization", "Java", "Smart Mobility Systems"], [["GitHub Repository", "https://github.com/VikasithaSathsara/Game-Map-Pathfinding-System.git", "github"]]],
  ["Consultation Management System", "", "Developed an object-oriented Java application with a graphical interface to manage doctors, patient registrations, consultation bookings and costs, streamlining healthcare administration.", ["GUI Development" , "Object-Oriented Programming", "Good Health and Well-being"], [["GitHub Repository", "https://github.com/VikasithaSathsara/Consultation-Management-System.git", "github"]]],
  // ["Academic Progression Prediction System", "", "Developed a Python-based application to predict student academic progression outcomes, incorporating input validation, file handling, data structures, and histogram visualisation to support academic performance analysis.", [ "Data Visualisation" ,"Python", "Quality Education"], [["GitHub Repository", "#"]]],
];

export const SERVE = [
  ["", "President Scout, Troop Leader & Volunteer Instructor", "St. Aloysius' College, Galle, Sri Lanka", ["Achieved the President’s Scout Award, the highest distinction in Sri Lankan scouting.", "Represented Sri Lanka at the 20th Thailand International Scout Jamboree and received the Hanuman Award, a distinction awarded to a select group of participants for exceptional scouting skills.", "Served as the School Scout Troop Leader (2017–2018), leading and coordinating scouting activities.", "Served as a Volunteer Scout Instructor, supporting youth development through practical training, education, and mentorship."], ["Leadership","International Representation", "Cross-Cultural Engagement", "Teamwork", "Community Service", "Mentorship", "Youth Development"],
  [{ l: "President's Award", src: president }, { l: "International Jamboree", src: participation }, { l: "Hanuman Award", src: hanuman }, { l: "National Jamboree", src: njamboree }]],
  ["", "Rotaract & Leo Club Member", "Informatics Institute of Technology (IIT), Sri Lanka ", ["Actively participated in Rotaract and Leo Club initiatives, including Hi 5, Shore Shine, and Leo Olympics, promoting community engagement, social inclusion and environmental sustainability."]],
  ["", "Member of Sasnaka Sansada Foundation", "Sasnaka Sansada Foundation, Sri Lanka", ["Actively participated in volunteer teaching activities, supporting students in their academic development and learning."],],
  ["", "Secretary – School Science Society", "St. Aloysius' College, Galle, Sri Lanka", ["Served as Secretary of the School Science Society and contributed to organizing 'SCIENTIA', a practical science exhibition promoting scientific exploration."], null, [{ l: "Character Certificate", src: character }]],
];

export const MOMENT_FEATURE = {
  tag: "Graduation",
  t: "BSc (Hons) Computer Science, First Class",
  d: "A proud milestone in my academic journey, reflecting years of dedication and continuous learning. Grateful to everyone who supported me along the way and excited for the next chapter in research and higher education.",
  l: "Graduation photo",
  src: p2,
};
export const MOMENTS = [
  { g: "Scouting", items: [{ l: "School President’s Scouts", src: s2 }, { l: "President’s Scout Award Ceremony" , src: s1}, { l: "Troop Leader", src: s3 }] },
  { g: "Rotaract & Leo", items: [{ l: "Hi 5", src: L1 }, { l: "Shore Shine", src: L4 }, { l: "Leo Olympics", src: L3 }] },
  { g: "Community Engagement", items: [{ l: "Academic Teaching", src: T1}, { l: "Old Scout Association", src: T2 }, { l: "Sasnaka Sansada Foundation", src: T3 }] },
];

export const WORK = [
  ["2026 – Present", "Associate Software Engineer", "HCLTech Sri Lanka", ["Work with Linux-based enterprise applications, focusing on system reliability, technical troubleshooting, and quality assurance, while providing L2 application support and managing identity and access permissions in accordance with information security best practices."], ["Site Reliability", "Linux", "Information Security", "Quality Assurance" , "ServiceNow" , "Application Operations"]],
  ["2026 – Present", "Teaching Assistant (Part-time)", "Informatics Institute of Technology (IIT), Sri Lanka", ["Support undergraduate teaching and learning in Applied AI and Cybersecurity modules, providing academic guidance and assisting students in understanding theoretical concepts."]],
  ["6 Months", "Software Engineer Intern", "HCLTech Sri Lanka", ["Successfully completed assigned training projects, gaining practical experience in front-end, back-end, and database technologies while developing foundational skills in application debugging, API testing, and Agile software development."], ],
  
];
export const CERTS = [["2024", " SnowPro Core", "Snowflake Inc", "https://achieve.snowflake.com/6af21159-a93b-4afe-941b-d4219505123c#acc.l3UVOaTf"], ["2024", "AWS Cloud Fundamentals", "AWS Skill Builder"]];

export const PROJECTS = [
  ["EcoSort", "IEEE conference paper on decision-level fusion of vision and sensor data for waste sorting.", ["Computer Vision", "Sensor Fusion", "Research"], ["Read paper", "Code"]],
  ["Final-year project", "Briefly describe the problem, your solution and the result.", ["Your stack"], ["Details", "Code"]],
  ["Project name", "Add a short description and a link to the repository or demo.", ["Tech"], ["Details", "Code"]],
];
export const SKILLS = [
  ["Languages", "c4", "rose", ["Python", "Java", "JavaScript", "C#", "C++","SQL"]],
  ["AI & Software Development", "c1", "teal", ["Machine Learning", "Deep Learning", "Edge AI", "Full-Stack Development",]],
  ["IoT & Embedded Systems", "c2", "blue", ["Arduino", "ESP32", "Embedded Programming"]],
  ["Systems & Security", "c3", "vio", ["Linux", "System Reliability", "Quality Assurance", "Information Security"]],
  ["Development Tools", "c5", "blue", ["ServiceNow", "Git", "GitHub", "Jira", "Postman"]],
  ["Soft skills", "c4", "rose", ["Teamwork", "Leadership", "Problem-Solving", "Teaching & Mentoring", "Cross-Cultural Communication"]],
];
export const ICONS = {
  cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  srch: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  usr: '<path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M21 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  cube: '<path d="m21 8-9-5-9 5v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
};
export const GOALS = [
  ["cap", "Academic goals", "Explain which programme you are applying to and what you want to learn by studying across European universities."],
  ["srch", "Research interests", "Describe the topics you want to explore and how they build on work such as EcoSort."],
  ["usr", "My contribution", "Describe how you will contribute to your cohort and bring the knowledge back to your academic communities."],
];
export const TONES = ["#12294a", "#163457", "#1d3a66", "#1a2f4f"];