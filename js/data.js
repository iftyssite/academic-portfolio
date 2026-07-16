// This file contains all the content for your portfolio website.
// You can edit the text, links, and image paths here.

const portfolioData = {
    // --- Global Settings ---
    profileName: "Mehedi Hasan",
    contactEmail: "mh3338938@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/mehedimedai/",
    githubUrl: "#",
    googleScholarUrl: "#",
    cvFileName: "europass-cv.pdf", // Ensure this file exists in the 'cv' folder

    // --- Home Page: Hero Section ---
    heroHeadline: "Aspiring Researcher in [Your Field]",
    heroSubtitle: "Exploring the intersection of [Topic A] and [Topic B] to solve [Specific Problem].",
    heroDescription: "Welcome to my digital headquarters. I am a dedicated researcher with a passion for uncovering new insights in [Your Field]. My work spans across [Methodology 1] and [Methodology 2], focusing on driving sustainable and innovative solutions.",
    heroImage: "images/profile-placeholder.jpg",
    heroImageAlt: "Firstname Lastname Professional Headshot",

    // --- Home Page: The Journey (Timeline) ---
    timeline: {
        past: {
            title: "Academic Foundation",
            content: "Completed my BSc in [Major] at [University Name], where I developed a strong foundation in [Key Subject]. My thesis, titled \"[Thesis Title]\", explored [Brief Description], which sparked my initial interest in [Specific Field]. During this time, I also contributed to a project on [Past Project Topic], utilizing [Tools/Methods]."
        },
        present: {
            title: "Current Endeavors",
            content: "Currently working as a [Role] at [Institution/Lab]. I am managing a research project focused on [Current Research Topic]. We are utilizing [Methodologies] to analyze [Data/Phenomenon]. I am also finalizing a working paper titled \"[Working Paper Title]\" which demonstrates my capability to conduct independent, rigorous research."
        },
        future: {
            title: "Research Goals & Ambitions",
            content: "My goal is to pursue a PhD program in Europe, focusing on [Specific Problem to Solve]. I aim to employ [Specific Methodology] to address the gaps in current literature regarding [Topic]. I am eager to contribute to the 'Open Science' community and collaborate with experts to bring impactful, evidence-based solutions to life."
        }
    },

    // --- Home Page: Gallery ---
    gallery: [
        {
            image: "images/gallery-1-placeholder.jpg",
            alt: "Presenting findings at the International Conference on [Topic]",
            caption: "Presenting at the International Conference on [Topic], 2024."
        },
        {
            image: "images/gallery-2-placeholder.jpg",
            alt: "Conducting fieldwork in [Location]",
            caption: "Conducting fieldwork in [Location] for environmental data collection."
        },
        {
            image: "images/gallery-3-placeholder.jpg",
            alt: "Collaborating with team in the laboratory",
            caption: "Collaborating with the research team at [Lab Name]."
        }
    ],

    // --- Projects Page: Thematic Clusters ---
    projectClusters: [
        {
            themeTitle: "Theme 1: Data Analytics & Machine Learning",
            projects: [
                {
                    id: "project-1", // Unique ID used for linking to details
                    title: "Predictive Modeling for Climate Change",
                    image: "images/project1-placeholder.jpg",
                    alt: "Predictive Model Visualization",
                    summary: "Developed a machine learning model to predict local temperature variations using historical weather datasets. Role: Lead Analyst."
                },
                {
                    id: "project-2",
                    title: "Automated Data Pipeline Architecture",
                    image: "images/project2-placeholder.jpg",
                    alt: "Data Pipeline Architecture",
                    summary: "Designed and implemented a scalable data pipeline for processing high-frequency sensor data. Role: Data Engineer."
                }
            ]
        },
        {
            themeTitle: "Theme 2: Environmental Sustainability",
            projects: [
                {
                    id: "project-3",
                    title: "Urban Heat Island Mitigation",
                    image: "images/project3-placeholder.jpg",
                    alt: "Fieldwork Analysis",
                    summary: "Analyzed the impact of green roofs on urban heat islands using remote sensing data and local climate models."
                }
            ]
        }
    ],

    // --- Project Detail Pages ---
    // Note: The keys here must match the 'id' of the projects defined above.
    projectDetails: {
        "project-1": {
            title: "Predictive Modeling for Climate Change",
            subtitle: "A data-driven approach to forecasting local temperature anomalies.",
            role: "Lead Analyst",
            timeline: "Jan 2025 - Dec 2025",
            type: "Group Research",
            purpose: "The primary objective of this project was to develop a robust machine learning model capable of predicting localized temperature variations over a 10-year horizon. This is crucial for local governments to prepare for extreme weather events.",
            methodology: "We utilized a time-series forecasting approach, specifically employing Long Short-Term Memory (LSTM) neural networks. The dataset comprised 50 years of historical weather data, including humidity, wind speed, and atmospheric pressure, sourced from the National Meteorological Service. \n\n<ul><li><strong>Data Preprocessing:</strong> Handled missing values using interpolation and normalized the features.</li><li><strong>Model Architecture:</strong> Designed a two-layer LSTM with dropout for regularization.</li><li><strong>Validation:</strong> Used k-fold cross-validation tailored for time-series data.</li></ul>",
            visualImage: "images/project1-detail-placeholder.jpg",
            visualAlt: "Graph showing actual vs predicted temperature variations",
            visualCaption: "Figure 1: Actual vs. Predicted temperature variations on the test dataset.",
            outcomes: "The model achieved a Mean Absolute Error (MAE) of 0.8°C on the test set, outperforming baseline statistical models by 15%. The findings were presented at the Annual Climate Informatics Symposium and a working paper is currently under review.",
            githubLink: "#",
            osfLink: "#"
        },
        "project-2": {
            title: "Automated Data Pipeline Architecture",
            subtitle: "Scaling data processing for high-frequency sensors.",
            role: "Data Engineer",
            timeline: "Feb 2024 - Nov 2024",
            type: "Industry Project",
            purpose: "To build a fault-tolerant data pipeline.",
            methodology: "Utilized Apache Kafka and Spark Streaming.",
            visualImage: "images/project2-placeholder.jpg",
            visualAlt: "Architecture Diagram",
            visualCaption: "System architecture for the pipeline.",
            outcomes: "Reduced data latency by 40%.",
            githubLink: "#",
            osfLink: "#"
        },
        "project-3": {
            title: "Urban Heat Island Mitigation",
            subtitle: "Evaluating green infrastructure impact.",
            role: "Researcher",
            timeline: "Jun 2023 - Dec 2023",
            type: "Thesis Project",
            purpose: "Understand temperature differentials in urban zones.",
            methodology: "Satellite imagery analysis using QGIS.",
            visualImage: "images/project3-placeholder.jpg",
            visualAlt: "Heatmap",
            visualCaption: "Heatmap of urban zones.",
            outcomes: "Identified optimal zones for green roof implementation.",
            githubLink: "#",
            osfLink: "#"
        }
    }
};

// Make it accessible globally
window.portfolioData = portfolioData;
