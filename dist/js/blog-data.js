/* ==========================================================================
   Portfolio Content Data — Reza Darooei
   Projects sorted newest -> oldest using verified YouTube dates.
   Blog posts are loaded dynamically from posts/posts.json (with fallback here).
   ========================================================================== */

window.PORTFOLIO_DATA = {
  skills: {
    "data-science": [
      { name: "Deep Learning (PyTorch / TensorFlow)", level: "Advanced", pct: 94 },
      { name: "Medical Image Analysis (OCT / MRI)", level: "Expert", pct: 95 },
      { name: "Large Language Models & Generative AI", level: "Advanced", pct: 90 },
      { name: "Hugging Face Ecosystem & Prompt Engineering", level: "Advanced", pct: 88 },
      { name: "Classic Machine Learning & Signal Processing", level: "Expert", pct: 92 },
      { name: "Azure AI & Cloud ML Pipelines", level: "Proficient", pct: 82 },
      { name: "Data Visualization (Power BI, Tableau)", level: "Proficient", pct: 80 },
      { name: "Sparse Representations & Wavelet/X-Let Transforms", level: "Expert", pct: 94 }
    ],
    "immersive": [
      { name: "Unreal Engine 5 (C++ & Blueprints)", level: "Expert", pct: 96 },
      { name: "Unity (C# & Medical VR)", level: "Advanced", pct: 88 },
      { name: "Virtual & Augmented Reality Systems", level: "Expert", pct: 95 },
      { name: "Interactive Clinical Simulation Design", level: "Expert", pct: 92 },
      { name: "Digital Human Design (Daz3D, iClone)", level: "Advanced", pct: 85 },
      { name: "3D Modeling & Animation (Maya)", level: "Proficient", pct: 78 }
    ],
    "programming": [
      { name: "Python", level: "Advanced", pct: 95 },
      { name: "C++", level: "Advanced", pct: 90 },
      { name: "MATLAB (Research & Signal Processing)", level: "Proficient", pct: 88 },
      { name: "HTML5 & CSS3", level: "Proficient", pct: 88 },
      { name: "C#", level: "Intermediate", pct: 78 },
      { name: "JavaScript", level: "Basic–Intermediate", pct: 70 }
    ],
    "engineering": [
      { name: "Regulatory Affairs (FDA Compliance for AI)", level: "Specialist", pct: 90 },
      { name: "Git / SourceTree & Software Engineering", level: "Advanced", pct: 88 },
      { name: "Android Studio & Mobile Prototyping", level: "Proficient", pct: 76 },
      { name: "Startup Strategy & Digital Health Commercialization", level: "Founder", pct: 86 },
      { name: "Video & Scientific Production (Camtasia, Canva)", level: "Proficient", pct: 82 },
      { name: "Algorithmic Trading (Forex)", level: "Proficient", pct: 75 }
    ]
  },

  projects: [
    {
      id: "pediatrust-vr",
      title: "PediaTrust — VR Pediatric Communication Training",
      date: "Aug 2026",
      category: "vr",
      categories: ["vr", "ai"],
      categoryLabel: "VR & Medical",
      image: "https://img.youtube.com/vi/UTrb-q-6p0w/mqdefault.jpg",
      shortDesc: "AI-powered immersive VR trust-building learning system at the University of Bern (BeLEARN) teaching soft-skills to pediatric physicians.",
      fullDesc: "PediaTrust is an AI-powered immersive trust-building learning system developed at the Software Engineering Group (SEG), University of Bern, funded by BeLEARN (105,000 CHF), Hasler Foundation (50,000 CHF), and the Swiss Government Excellence Scholarship. It trains young physicians to communicate empathetically and build trust with distressed pediatric patients.",
      tags: ["PediaTrust", "BeLEARN", "University of Bern", "Medical VR", "AI"],
      link: "https://belearn.swiss/en/research-practice/projects/pediatrust-ai-immersive-trust-building-pediatric-education/",
      linkLabel: "Official BeLEARN Project Page",
      secondaryLink: "https://www.youtube.com/watch?v=UTrb-q-6p0w",
      secondaryLinkLabel: "Watch Video on YouTube",
      youtubeId: "UTrb-q-6p0w"
    },
    {
      id: "unreal-59-animation",
      title: "Unreal 5.9 Animation Generation",
      date: "Nov 2026",
      category: "vr",
      categories: ["vr", "game"],
      categoryLabel: "VR & Animation",
      image: "https://img.youtube.com/vi/sEJnEpIZFuU/mqdefault.jpg",
      shortDesc: "Next-generation character animation generation pipeline built in Unreal Engine 5.9 for realistic VR digital humans.",
      fullDesc: "Showcasing real-time animation generation workflows in Unreal Engine 5.9—exploring automated motion synthesis and expressive character movement for VR simulations and virtual patients.",
      tags: ["Unreal Engine 5.9", "VR Digital Humans", "Animation Generation", "Real-Time 3D"],
      link: "https://www.youtube.com/watch?v=sEJnEpIZFuU",
      linkLabel: "Watch on YouTube",
      youtubeId: "sEJnEpIZFuU"
    },
    {
      id: "unreal-58-animation",
      title: "Unreal 5.8 New Animation Update",
      date: "Jul 2026",
      category: "vr",
      categories: ["vr", "game"],
      categoryLabel: "VR & Animation",
      image: "https://img.youtube.com/vi/W8OCi_LicGA/mqdefault.jpg",
      shortDesc: "Exploring Unreal Engine 5.8 character animation tools and real-time facial/body motion refinements for VR simulations.",
      fullDesc: "Demonstration of updated animation capabilities in Unreal Engine 5.8, focusing on smoother transitions and responsive character control applicable to interactive virtual patients and serious games.",
      tags: ["Unreal Engine 5.8", "VR Digital Humans", "Character Animation"],
      link: "https://www.youtube.com/watch?v=W8OCi_LicGA",
      linkLabel: "Watch on YouTube",
      youtubeId: "W8OCi_LicGA"
    },
    {
      id: "llm-demo-website",
      title: "LLM Interactive Demo Website",
      date: "Jan 2026",
      category: "ai",
      categories: ["ai"],
      categoryLabel: "AI & Data Science",
      image: "https://img.youtube.com/vi/t_Tz49j0MIU/mqdefault.jpg",
      shortDesc: "End-to-end Large Language Model web integration connecting Gemini/Hugging Face agents to a live portfolio site.",
      fullDesc: "Walkthrough of building and deploying a custom LLM-powered career assistant with function calling, real-time notifications, and seamless web embedding.",
      tags: ["LLM", "Gemini API", "Hugging Face", "Gradio", "Web AI"],
      link: "https://www.youtube.com/watch?v=t_Tz49j0MIU",
      linkLabel: "Watch on YouTube",
      youtubeId: "t_Tz49j0MIU"
    },
    {
      id: "realtime-animation",
      title: "Realtime Digital Human Animation",
      date: "2023",
      category: "vr",
      categories: ["vr", "game"],
      categoryLabel: "VR & Animation",
      image: "https://img.youtube.com/vi/IvxprbDJjRE/mqdefault.jpg",
      shortDesc: "Real-time facial and skeletal animation pipeline for lifelike interactive VR characters.",
      fullDesc: "Demonstrates real-time animation streaming and rigging workflows designed for responsive digital humans in healthcare VR and serious-game experiences.",
      tags: ["Realtime Animation", "Digital Humans", "Unreal Engine", "VR"],
      link: "https://www.youtube.com/watch?v=IvxprbDJjRE",
      linkLabel: "Watch on YouTube",
      youtubeId: "IvxprbDJjRE"
    },
    {
      id: "frozen-shoulder-mvp",
      title: "Frozen Shoulder Rehabilitation MVP",
      date: "2022",
      category: "vr",
      categories: ["vr"],
      categoryLabel: "VR & Medical",
      image: "https://img.youtube.com/vi/7LZ1tS36jUw/mqdefault.jpg",
      shortDesc: "Interactive serious-game MVP for guided frozen-shoulder physical therapy and range-of-motion exercises.",
      fullDesc: "Developed as part of Ortho Game's digital rehabilitation suite. Turns repetitive physiotherapy movements into engaging, guided interactive tasks that track patient consistency and motivation.",
      tags: ["Ortho Game", "Rehabilitation", "Serious Games", "MedTech"],
      link: "https://www.youtube.com/watch?v=7LZ1tS36jUw",
      linkLabel: "Watch MVP Video",
      youtubeId: "7LZ1tS36jUw"
    },
    {
      id: "ai-in-medicine-talk",
      title: "AI in Medicine — Practical Examples",
      date: "2022",
      category: "ai",
      categories: ["ai"],
      categoryLabel: "AI & Data Science",
      image: "https://img.youtube.com/vi/64khSmQCIoQ/mqdefault.jpg",
      shortDesc: "Educational overview of real-world biomedical AI applications across medical imaging and clinical workflows (Persian).",
      fullDesc: "A practical walkthrough of how deep learning and machine learning transform medical diagnostics, imaging segmentation, and clinical decision support.",
      tags: ["AI in Medicine", "Education", "Medical Imaging"],
      link: "https://www.youtube.com/watch?v=64khSmQCIoQ",
      linkLabel: "Watch Talk",
      youtubeId: "64khSmQCIoQ"
    },
    {
      id: "vr-conference-room",
      title: "Virtual Reality Conference Room",
      date: "2021",
      category: "vr",
      categories: ["vr"],
      categoryLabel: "VR & Medical",
      image: "https://img.youtube.com/vi/7nFKZ6YUV2w/mqdefault.jpg",
      shortDesc: "Interactive multi-user VR environment built for remote presentations and immersive collaboration.",
      fullDesc: "Custom 3D virtual meeting space built to explore spatial presence, avatar interaction, and immersive remote collaboration.",
      tags: ["Virtual Reality", "Spatial Computing", "3D Environment"],
      link: "https://www.youtube.com/watch?v=7nFKZ6YUV2w",
      linkLabel: "Watch Demo",
      youtubeId: "7nFKZ6YUV2w"
    },
    {
      id: "vr-acrophobia",
      title: "BarBam — VR Acrophobia Treatment Game",
      date: "2020",
      category: "vr",
      categoryLabel: "VR & Medical",
      image: "img/items/item2.png",
      shortDesc: "Peer-reviewed virtual reality exposure therapy game for treating fear of heights (published at ISGS 2019).",
      fullDesc: "An interactive VR serious game developed with medical researchers at Isfahan University of Medical Sciences. Uses progressive height exposure scenarios to support clinical acrophobia therapy safely.",
      tags: ["VR Exposure Therapy", "Unreal Engine", "Published Research"],
      link: "https://www.youtube.com/watch?v=v7TVm08EP94",
      linkLabel: "Watch BarBam Demo",
      youtubeId: "v7TVm08EP94"
    },
    {
      id: "python-unreal-ml",
      title: "Python for Unreal Engine & ML Integration",
      date: "2019",
      category: "ai",
      categoryLabel: "AI & Data Science",
      image: "img/items/item9.jpg",
      shortDesc: "Integrating Python ML pipelines directly with Unreal Engine for intelligent, real-time 3D simulations (2K+ views).",
      fullDesc: "Demonstrates bridging real-time Unreal Engine environments with Python machine learning libraries so simulations can run live inference, adaptive behaviors, and automated telemetry analysis.",
      tags: ["Python", "Unreal Engine", "Machine Learning", "Real-Time AI"],
      link: "https://www.youtube.com/watch?v=k8k5lzwC-SA",
      linkLabel: "Watch on YouTube",
      youtubeId: "k8k5lzwC-SA"
    },
    {
      id: "vr-mri",
      title: "MRI 3D Visualization Using Virtual Reality",
      date: "2019",
      category: "vr",
      categoryLabel: "VR & Medical",
      image: "img/items/item3.png",
      shortDesc: "Immersive VR MRI visualization and pediatric familiarization designed to reduce scan anxiety.",
      fullDesc: "Simulates the MRI scanner environment and 3D medical imaging data in VR—forming foundational technology later expanded through Echosim to reduce pediatric anxiety and improve scan cooperation.",
      tags: ["VR", "MRI Visualization", "Serious Games", "Healthcare"],
      link: "https://www.youtube.com/watch?v=JxnxCSaiiFI",
      linkLabel: "Watch Demo",
      youtubeId: "JxnxCSaiiFI"
    },
    {
      id: "cnn-template",
      title: "Deep Learning CNN Template & OCT Pipelines",
      date: "2019",
      category: "ai",
      categoryLabel: "AI & Data Science",
      image: "img/items/item7.png",
      shortDesc: "Reusable Convolutional Neural Network framework built for biomedical imaging and rapid deep learning experimentation.",
      fullDesc: "Modular deep learning architecture template related to doctoral research on automated segmentation of retinal cysts in Optical Coherence Tomography (OCT) scans using X-Let / Dual-Tree Complex Wavelet transforms.",
      tags: ["Deep Learning", "CNN", "Python", "Biomedical Imaging"],
      link: "https://github.com/rezadarooei/Convlutenal-Nural-Network-template-",
      linkLabel: "View on GitHub",
      youtubeId: ""
    },
    {
      id: "battle-in-rome",
      title: "Rome Battle (Unreal Engine Third-Person Game)",
      date: "2018",
      category: "game",
      categoryLabel: "Game Dev & Animation",
      image: "img/items/item1.png",
      shortDesc: "3D action game showcase built in Unreal Engine featuring custom combat mechanics, lighting, and AI enemies.",
      fullDesc: "A third-person Unreal Engine game project featuring custom level design, AI combat behavior, character animations, and atmospheric rendering.",
      tags: ["Unreal Engine", "Game Development", "C++ / Blueprints"],
      link: "https://www.youtube.com/watch?v=ah9BIEnHnlM",
      linkLabel: "Watch Gameplay",
      youtubeId: "ah9BIEnHnlM"
    },
    {
      id: "how-mri-works",
      title: "How MRI Works — 3D Medical Animation",
      date: "2018",
      category: "vr",
      categoryLabel: "VR & Medical",
      image: "img/items/item6.png",
      shortDesc: "Concise 3D medical visualization explaining MRI physics and imaging workflows for students and patients.",
      fullDesc: "A clear visual breakdown of Magnetic Resonance Imaging principles created to make biomedical engineering concepts accessible to students and patients.",
      tags: ["Medical Animation", "MRI", "3D Visualization"],
      link: "https://www.youtube.com/watch?v=PRvsvDLt9Ps",
      linkLabel: "Watch Video",
      youtubeId: "PRvsvDLt9Ps"
    },
    {
      id: "online-coop-game",
      title: "Online Multiplayer Co-op Game (GitHub)",
      date: "2018",
      category: "game",
      categoryLabel: "Game Dev & Animation",
      image: "img/items/item8.jpg",
      shortDesc: "Networked Unreal Engine C++ co-op game with client-server replication and synchronized AI.",
      fullDesc: "Open-source multiplayer co-op project built in Unreal Engine with C++, covering network replication, shared game states, and cooperative combat mechanics.",
      tags: ["Unreal Engine", "C++", "Networking", "Multiplayer"],
      link: "https://github.com/rezadarooei/COOPGame",
      linkLabel: "View on GitHub",
      youtubeId: ""
    },
    {
      id: "matlab-unity",
      title: "Unity + MATLAB 3D Medical Imaging Bridge",
      date: "2017",
      category: "vr",
      categoryLabel: "VR & Medical",
      image: "img/items/item4.png",
      shortDesc: "Real-time link between MATLAB biomedical signal/image processing and Unity 3D visualization (2.5K+ views).",
      fullDesc: "Connects MATLAB's scientific signal and medical-image processing stack directly to Unity 3D scenes for interactive visualization and therapeutic biofeedback.",
      tags: ["Unity", "MATLAB", "3D Medical Imaging", "Signal Processing"],
      link: "https://www.youtube.com/watch?v=_8dAeVzSVTI",
      linkLabel: "Watch Demo",
      youtubeId: "_8dAeVzSVTI"
    }
  ],

  publications: [
    {
      year: 2026,
      topic: "respiratory",
      title: "Airflow Shear Stress as a Possible Factor Contributing to Ventilator-Induced Lung Injury",
      authors: "<strong>R. Darooei</strong>, M. Nazari, M. Raoufy",
      venue: "Tanaffos",
      url: "https://scholar.google.com/citations?user=PK2kDN8AAAAJ&hl=en",
      linkLabel: "Google Scholar",
      bibtex: "@article{darooei2026airflow,\n  title={Airflow Shear Stress as a possible factor contributing to ventilator-induced lung injury},\n  author={Darooei, Reza and Nazari, Milad and Raoufy, Mohammad Reza},\n  journal={Tanaffos},\n  year={2026}\n}"
    },
    {
      year: 2023,
      topic: "oct",
      title: "Optimal Deep Learning Architecture for Automated Segmentation of Cysts in OCT Images Using X-Let Transforms",
      authors: "<strong>R. Darooei</strong>, M. Nazari, R. Kafieh, H. Rabbani",
      venue: "Diagnostics 13 (12), 1994",
      url: "https://doi.org/10.3390/diagnostics13121994",
      linkLabel: "DOI: 10.3390/diagnostics13121994",
      bibtex: "@article{darooei2023optimal,\n  title={Optimal Deep Learning Architecture for Automated Segmentation of Cysts in OCT Images Using X-Let Transforms},\n  author={Darooei, Reza and Nazari, Milad and Kafieh, Rahele and Rabbani, Hossein},\n  journal={Diagnostics},\n  volume={13},\n  number={12},\n  pages={1994},\n  year={2023}\n}"
    },
    {
      year: 2023,
      topic: "oct",
      title: "Loss-Modified Transformer-Based U-Net for Accurate Segmentation of Fluids in Optical Coherence Tomography Images of Retinal Diseases",
      authors: "<strong>R. Darooei</strong>, M. Nazari, R. Kafieh, H. Rabbani",
      venue: "Journal of Medical Signals & Sensors",
      url: "https://doi.org/10.4103/jmss.jmss_52_22",
      linkLabel: "DOI: 10.4103/jmss.jmss_52_22",
      bibtex: "@article{darooei2023loss,\n  title={Loss-Modified Transformer-Based U-Net for Accurate Segmentation of Fluids in Optical Coherence Tomography Images of Retinal Diseases},\n  author={Darooei, Reza and Nazari, Milad and Kafieh, Rahele and Rabbani, Hossein},\n  journal={Journal of Medical Signals \\& Sensors},\n  year={2023}\n}"
    },
    {
      year: 2022,
      topic: "oct",
      title: "Dual-Tree Complex Wavelet Input Transform for Cyst Segmentation in OCT Images Based on a Deep Learning Framework",
      authors: "<strong>R. Darooei</strong>, M. Nazari, R. Kafieh, H. Rabbani",
      venue: "Photonics 10 (1), 11",
      url: "https://doi.org/10.3390/photonics10010011",
      linkLabel: "DOI: 10.3390/photonics10010011",
      bibtex: "@article{darooei2022dual,\n  title={Dual-Tree Complex Wavelet Input Transform for Cyst Segmentation in OCT Images Based on a Deep Learning Framework},\n  author={Darooei, Reza and Nazari, Milad and Kafieh, Rahele and Rabbani, Hossein},\n  journal={Photonics},\n  volume={10},\n  number={1},\n  pages={11},\n  year={2022}\n}"
    },
    {
      year: 2020,
      topic: "clinical",
      title: "Differentiation of Inflammatory Papulosquamous Skin Diseases Based on Skin Biophysical and Ultrasonographic Properties: A Decision Tree Model",
      authors: "T. Yazdanparast, K. Yazdani, S. A. Nasrollahi, M. Nazari, <strong>R. Darooei</strong>, A. Firooz",
      venue: "Indian Journal of Dermatology, Venereology, and Leprology 86 (6), 752",
      url: "https://doi.org/10.4103/ijdvl.ijdvl_842_19",
      linkLabel: "DOI: 10.4103/ijdvl.ijdvl_842_19",
      bibtex: "@article{yazdanparast2020differentiation,\n  title={Differentiation of inflammatory papulosquamous skin diseases based on skin biophysical and ultrasonographic properties: A decision tree model},\n  author={Yazdanparast, Taraneh and Yazdani, Kamran and Nasrollahi, Saman Ahmad and Nazari, Milad and Darooei, Reza and Firooz, Alireza},\n  journal={Indian Journal of Dermatology, Venereology and Leprology},\n  volume={86},\n  number={6},\n  pages={752},\n  year={2020}\n}"
    },
    {
      year: 2019,
      topic: "vr",
      title: "BarBam: A New Acrophobia Virtual Reality Game",
      authors: "<strong>R. Darooei</strong>, A. Vard, H. Rabbani",
      venue: "2019 International Serious Games Symposium (ISGS), 48–53",
      url: "https://doi.org/10.1109/isgs49501.2019.9047012",
      linkLabel: "DOI: 10.1109/isgs49501.2019.9047012",
      bibtex: "@inproceedings{darooei2019barbam,\n  title={BarBam: A New Acrophobia Virtual Reality Game},\n  author={Darooei, Reza and Vard, Alireza and Rabbani, Hossein},\n  booktitle={2019 International Serious Games Symposium (ISGS)},\n  pages={48--53},\n  year={2019}\n}"
    },
    {
      year: 2017,
      topic: "clinical",
      title: "Discriminating Tuberculous Pleural Effusion from Malignant Pleural Effusion Based on Routine Pleural Fluid Biomarkers, Using Mathematical Methods",
      authors: "<strong>R. Darooei</strong>, G. Sanadgol, A. Gh-Nataj, M. Almasnia, A. Darivishi",
      venue: "Tanaffos 16 (2), 157",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5749329/",
      linkLabel: "PubMed Central (PMC5749329)",
      bibtex: "@article{darooei2017discriminating,\n  title={Discriminating tuberculous pleural effusion from malignant pleural effusion based on routine pleural fluid biomarkers, using mathematical methods},\n  author={Darooei, Reza and Sanadgol, G and Gh-Nataj, A and Almasnia, M and Darivishi, A},\n  journal={Tanaffos},\n  volume={16},\n  number={2},\n  pages={157},\n  year={2017}\n}"
    },
    {
      year: 2016,
      topic: "respiratory",
      title: "Role of Shear Stress in Ventilator-Induced Lung Injury",
      authors: "H. Jamaati, M. Nazari, <strong>R. Darooei</strong>, T. Ghafari, M. R. Raoufy",
      venue: "The Lancet Respiratory Medicine 4 (8), e41–e42",
      url: "https://doi.org/10.1016/s2213-2600(16)30159-x",
      linkLabel: "DOI: 10.1016/s2213-2600(16)30159-x",
      bibtex: "@article{jamaati2016role,\n  title={Role of shear stress in ventilator-induced lung injury},\n  author={Jamaati, Hamidreza and Nazari, Milad and Darooei, Reza and Ghafari, Tara and Raoufy, Mohammad Reza},\n  journal={The Lancet Respiratory Medicine},\n  volume={4},\n  number={8},\n  pages={e41--e42},\n  year={2016}\n}"
    },
    {
      year: 2016,
      topic: "respiratory",
      title: "Classification of Asthma Based on Nonlinear Analysis of Breathing Pattern",
      authors: "M. R. Raoufy, T. Ghafari, <strong>R. Darooei</strong>, M. Nazari, S. A. Mahdaviani",
      venue: "PLOS ONE 11 (1), e0147976",
      url: "https://doi.org/10.1371/journal.pone.0147976",
      linkLabel: "DOI: 10.1371/journal.pone.0147976",
      bibtex: "@article{raoufy2016classification,\n  title={Classification of asthma based on nonlinear analysis of breathing pattern},\n  author={Raoufy, Mohammad Reza and Ghafari, Tara and Darooei, Reza and Nazari, Milad and Mahdaviani, Seyed Alireza},\n  journal={PLOS ONE},\n  volume={11},\n  number={1},\n  pages={e0147976},\n  year={2016}\n}"
    },
    {
      year: 2015,
      topic: "respiratory",
      title: "Asthma Diagnosis Based on Respiratory Dynamic Using Sparse Representation-Based Classifier",
      authors: "<strong>R. Darooei</strong>, A. Mahloojifar, M. R. Raoufy",
      venue: "22nd Iranian Conference on Biomedical Engineering (ICBME), 216–220",
      url: "https://doi.org/10.1109/icbme.2015.7404145",
      linkLabel: "DOI: 10.1109/icbme.2015.7404145",
      bibtex: "@inproceedings{darooei2015asthma,\n  title={Asthma diagnosis based on respiratory dynamic using sparse representation-based classifier},\n  author={Darooei, Reza and Mahloojifar, Ali and Raoufy, Mohammad Reza},\n  booktitle={2015 22nd Iranian Conference on Biomedical Engineering (ICBME)},\n  pages={216--220},\n  year={2015}\n}"
    }
  ],

  /* Fallback posts if opened locally via file:// where fetch('posts/posts.json') is blocked */
  blogPosts: [
    {
      id: "vr-pediatric-communication",
      title: "PediaTrust: Designing VR Scenarios for Pediatric Communication Training",
      category: "Healthcare VR",
      date: "Aug 2026",
      readTime: "5 min read",
      tags: ["PediaTrust", "VR", "Medical Education", "University of Bern"],
      excerpt: "How controlled virtual reality environments and expressive digital humans help young physicians build trust with distressed children before stepping into real emergency rooms.",
      markdown: "Communicating with a frightened child in a high-stress clinical setting is one of the hardest skills for young physicians to master.\n\n## Why Blended VR Learning Works\nIn our **PediaTrust** research at the University of Bern, we combine **virtual reality simulations** with structured clinical debriefing.\n\nWatch our [PediaTrust demo video on YouTube](https://www.youtube.com/watch?v=UTrb-q-6p0w)."
    }
  ]
};
