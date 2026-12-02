/* ==========================================================================
   Portfolio Content Data — Easy to edit & extend!
   To add a new blog post, project, or publication, append an entry below.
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
      { name: "Unreal Engine (C++ & Blueprints)", level: "Expert", pct: 96 },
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
      id: "unibe-pediatric-vr",
      title: "VR Pediatric Communication Training",
      category: "vr",
      categoryLabel: "VR & Medical",
      image: "",
      icon: "fa-vr-cardboard",
      shortDesc: "VR-based blended-learning solution at the University of Bern training young physicians to communicate with distressed pediatric patients.",
      fullDesc: "Developed at the Software Engineering Group (SEG), University of Bern, supported by the Swiss Government Excellence Scholarship, Hasler Foundation (50,000 CHF), and Belearn (105,000 CHF) grants. Features controlled immersive clinical scenarios for trust-building, empathy, and communication practice under high-stress pediatric care.",
      tags: ["University of Bern", "VR", "Medical Education", "Digital Humans", "AI"],
      link: "https://seg.inf.unibe.ch/",
      linkLabel: "SEG Lab Page",
      youtubeId: ""
    },
    {
      id: "vr-mri",
      title: "VR Pediatric MRI Familiarization (Echosim)",
      category: "vr",
      categoryLabel: "VR & Medical",
      image: "img/items/item3.png",
      shortDesc: "Serious VR game designed to reduce pediatric anxiety and improve patient cooperation prior to MRI procedures.",
      fullDesc: "Built as Cofounder & CEO of Ortho Game and Echosim. Simulates the sights, sounds, and workflow of an MRI scanner in a playful virtual environment so children and anxious patients become comfortable before entering the real scanner—reducing motion artifacts and sedation needs.",
      tags: ["VR", "Serious Games", "Healthcare Startup", "Pediatric MRI"],
      link: "https://www.youtube.com/watch?v=JxnxCSaiiFI&t=36s",
      linkLabel: "Watch Demo on YouTube",
      youtubeId: "JxnxCSaiiFI"
    },
    {
      id: "vr-acrophobia",
      title: "BarBam — VR Acrophobia Therapy",
      category: "vr",
      categoryLabel: "VR & Medical",
      image: "img/items/item2.png",
      shortDesc: "Peer-reviewed virtual reality exposure therapy game for treating fear of heights (published at ISGS 2019).",
      fullDesc: "An interactive VR serious game developed in collaboration with medical researchers at Isfahan University of Medical Sciences. Uses progressive height exposure scenarios to support clinical acrophobia therapy while maintaining patient safety and engagement.",
      tags: ["VR Exposure Therapy", "Unreal Engine", "Published Research"],
      link: "https://www.youtube.com/watch?v=ILBwPJpQr-I",
      linkLabel: "Watch Demo on YouTube",
      youtubeId: "ILBwPJpQr-I"
    },
    {
      id: "python-unreal-ml",
      title: "Machine Learning with Python inside Unreal Engine",
      category: "ai",
      categoryLabel: "AI & Data Science",
      image: "img/items/item9.jpg",
      shortDesc: "Integrating Python ML pipelines directly with Unreal Engine for intelligent, real-time 3D simulations.",
      fullDesc: "Demonstrates bridging real-time Unreal Engine environments with Python machine learning libraries so simulations can run live inference, adaptive behaviors, and automated telemetry analysis.",
      tags: ["Python", "Unreal Engine", "Machine Learning", "Real-time AI"],
      link: "https://youtu.be/k8k5lzwC-SA",
      linkLabel: "Watch Demo on YouTube",
      youtubeId: "k8k5lzwC-SA"
    },
    {
      id: "cnn-template",
      title: "Deep Learning CNN Template & OCT Pipelines",
      category: "ai",
      categoryLabel: "AI & Data Science",
      image: "img/items/item7.png",
      shortDesc: "Reusable Convolutional Neural Network framework built for biomedical imaging and rapid deep learning experimentation.",
      fullDesc: "Modular deep learning architecture template inspired by my doctoral research on automated segmentation of retinal cysts in Optical Coherence Tomography (OCT) scans using X-Let / Dual-Tree Complex Wavelet transforms and Transformer-based U-Nets.",
      tags: ["Deep Learning", "CNN", "Python", "Biomedical Imaging"],
      link: "https://github.com/rezadarooei/Convlutenal-Nural-Network-template-",
      linkLabel: "View Repository on GitHub",
      youtubeId: ""
    },
    {
      id: "matlab-unity",
      title: "MATLAB + Unity Medical Rehabilitation Bridge",
      category: "vr",
      categoryLabel: "VR & Medical",
      image: "img/items/item4.png",
      shortDesc: "Real-time signal processing link between MATLAB biomedical analytics and Unity therapeutic environments.",
      fullDesc: "Connects MATLAB's scientific signal-processing stack directly to Unity 3D scenes for interactive physical rehabilitation (including frozen-shoulder therapy) and biofeedback visualization.",
      tags: ["Unity", "MATLAB", "Signal Processing", "Rehabilitation"],
      link: "https://www.youtube.com/watch?v=_8dAeVzSVTI",
      linkLabel: "Watch Demo on YouTube",
      youtubeId: "_8dAeVzSVTI"
    },
    {
      id: "how-mri-works",
      title: "How MRI Works — 3D Medical Animation",
      category: "game",
      categoryLabel: "Game Dev & Animation",
      image: "img/items/item6.png",
      shortDesc: "Educational 3D visualization explaining MRI physics and imaging workflows for students and patients.",
      fullDesc: "A clear, visual breakdown of Magnetic Resonance Imaging principles created to bridge biomedical engineering concepts and patient education.",
      tags: ["Medical Animation", "3D Visualization", "Education"],
      link: "https://www.youtube.com/watch?v=PRvsvDLt9Ps",
      linkLabel: "Watch Video on YouTube",
      youtubeId: "PRvsvDLt9Ps"
    },
    {
      id: "battle-in-rome",
      title: "Battle In Rome",
      category: "game",
      categoryLabel: "Game Dev & Animation",
      image: "img/items/item1.png",
      shortDesc: "3D action game environment showcasing custom combat mechanics, lighting, and character animation.",
      fullDesc: "A full 3D game development showcase featuring custom level design, AI enemies, real-time combat mechanics, and atmospheric rendering.",
      tags: ["Game Development", "3D Environment", "C++ / Blueprints"],
      link: "https://www.youtube.com/watch?v=ah9BIEnHnlM&t=103s",
      linkLabel: "Watch Gameplay",
      youtubeId: "ah9BIEnHnlM"
    },
    {
      id: "online-coop-game",
      title: "Online Multiplayer Co-op Game",
      category: "game",
      categoryLabel: "Game Dev & Animation",
      image: "img/items/item8.jpg",
      shortDesc: "Networked Unreal Engine C++ co-op game with client-server replication and synchronized AI.",
      fullDesc: "Open-source multiplayer co-op project built in Unreal Engine with C++, covering network replication, shared game states, and cooperative combat mechanics.",
      tags: ["Unreal Engine", "C++", "Networking", "Multiplayer"],
      link: "https://github.com/rezadarooei/COOPGame",
      linkLabel: "View Repository on GitHub",
      youtubeId: ""
    },
    {
      id: "iclone-animation",
      title: "Digital Human & iClone Character Animation",
      category: "game",
      categoryLabel: "Game Dev & Animation",
      image: "img/items/item5.png",
      shortDesc: "Expressive character rigging, facial animation, and digital human storytelling built with iClone & Daz3D.",
      fullDesc: "Character pipeline demonstrating realistic facial expressions and motion capture workflows—foundational techniques later applied to virtual patients in medical VR training.",
      tags: ["iClone", "Daz3D", "Digital Humans", "Animation"],
      link: "https://www.youtube.com/watch?v=dEXHCjyoCR8",
      linkLabel: "Watch Animation",
      youtubeId: "dEXHCjyoCR8"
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

  /* ========================================================================
     BLOG POSTS — Add new posts right here! They automatically appear in the
     Blog section with filtering, search, and a full reading modal.
     ======================================================================== */
  blogPosts: [
    {
      id: "vr-pediatric-communication",
      title: "Designing VR Scenarios for Pediatric Communication Training",
      category: "Healthcare VR",
      date: "Oct 2026",
      readTime: "5 min read",
      tags: ["VR", "Medical Education", "Digital Humans", "University of Bern"],
      excerpt: "How controlled virtual reality environments and expressive digital humans help young physicians build trust with distressed children before stepping into real emergency rooms.",
      body: `
        <p>Communicating with a frightened child in a high-stress clinical setting is one of the hardest skills for young physicians to master. Traditional lectures cannot replicate emotional urgency, and practicing with real pediatric patients carries ethical and logistical limits.</p>
        <h4>Why Blended VR Learning Works</h4>
        <p>In our research at the Software Engineering Group (SEG) at the University of Bern, we combine <strong>virtual reality simulations</strong> with structured clinical debriefing. Rather than replacing human mentors, VR creates a safe, repeatable rehearsal space where trainees can experience realistic behavioral cues and refine their communication strategies.</p>
        <div class="article-callout">
          <strong>Key Insight:</strong> Realism in medical VR is less about photorealistic shaders and more about <em>behavioral responsiveness</em>—eye contact, vocal pacing, posture, and believable emotional transitions.
        </div>
        <h4>Technical Architecture Principles</h4>
        <ul>
          <li><strong>Expressive Digital Humans:</strong> Pipelines combining Daz3D, iClone, and Unreal Engine allow subtle micro-expressions that communicate anxiety, hesitation, or relief.</li>
          <li><strong>Controlled Branching Scenarios:</strong> Clinicians and educators need deterministic checkpoints so trainees can compare outcomes across multiple attempts.</li>
          <li><strong>AI-Assisted Dialogue & Feedback:</strong> Integrating modern LLMs enables natural conversational turns while still enforcing strict clinical safety guardrails.</li>
        </ul>
        <p>When immersive tech is co-designed directly with pediatricians and educational researchers, it stops feeling like a novelty demo and becomes a measurable clinical training instrument.</p>
      `
    },
    {
      id: "xlet-oct-segmentation",
      title: "Why Combining X-Let Wavelet Transforms with Deep Learning Boosts OCT Cyst Segmentation",
      category: "Medical AI",
      date: "Aug 2026",
      readTime: "6 min read",
      tags: ["Deep Learning", "OCT Imaging", "Wavelets", "Transformer U-Net"],
      excerpt: "Lessons from my PhD research: feeding domain-informed multiresolution transforms into CNN and Transformer U-Net architectures to overcome speckle noise in retinal OCT scans.",
      body: `
        <p>Optical Coherence Tomography (OCT) is the gold standard for diagnosing retinal pathologies such as Diabetic Macular Edema and Age-Related Macular Degeneration. Yet automated cyst segmentation remains notoriously tricky due to <strong>speckle noise</strong>, low-contrast fluid boundaries, and wide variation in cyst scale.</p>
        <h4>The Limit of Purely End-to-End Pixel Inputs</h4>
        <p>Standard convolutional and transformer architectures can learn multi-scale filters from scratch—<em>if</em> you have massive labeled datasets. In medical imaging, expert pixel-level annotations are expensive and scarce. Without structural priors, networks frequently overfit to noise or blur thin cyst boundaries.</p>
        <h4>Enter X-Let & Dual-Tree Complex Wavelet Transforms</h4>
        <p>Across our studies in <em>Photonics</em> (2022), <em>Diagnostics</em> (2023), and <em>JMSS</em> (2023), we found that decomposing OCT B-scans with directional multiresolution transforms—such as the <strong>Dual-Tree Complex Wavelet Transform (DTCWT)</strong> and X-Let families—gives deep networks an immediate edge:</p>
        <ul>
          <li><strong>Directional Sensitivity:</strong> Captures horizontal retinal layer transitions cleanly while isolating curved fluid pockets.</li>
          <li><strong>Shift Invariance & Noise Suppression:</strong> Separates high-frequency speckle noise from true anatomical edges before the first encoder layer.</li>
          <li><strong>Loss-Modified Transformer U-Nets:</strong> Pairing boundary-aware loss functions with hybrid attention improves Dice scores especially on small, hard-to-spot intraretinal cysts.</li>
        </ul>
        <div class="article-callout">
          <strong>Takeaway for Medical AI Engineers:</strong> Classical signal processing and modern deep learning are not rivals—hybridizing them consistently wins in data-constrained clinical domains.
        </div>
      `
    },
    {
      id: "fda-regulatory-ai-devices",
      title: "Navigating Regulatory Affairs for AI-Based Medical Devices: A Builder's Guide",
      category: "Regulatory & Startups",
      date: "May 2026",
      readTime: "5 min read",
      tags: ["FDA Compliance", "Medical AI", "Digital Health", "Startups"],
      excerpt: "Bridging the gap between research notebooks and market-approved clinical software—what I learned working as both a regulatory affairs specialist and a health-tech cofounder.",
      body: `
        <p>Many promising biomedical AI prototypes never reach a single hospital bedside—not because the model accuracy was too low, but because regulatory compliance was treated as an afterthought.</p>
        <h4>3 Things Every Digital-Health Founder Should Design Early</h4>
        <ul>
          <li><strong>Intended Use Defines Everything:</strong> Small wording shifts between "wellness/educational tool" and "clinical diagnostic decision support" completely change your risk classification and clinical evidence requirements.</li>
          <li><strong>Traceable Data & Model Lineage:</strong> Document dataset demographics, exclusion criteria, preprocessing steps, and validation splits from Day 1. Retroactively reconstructing provenance is painful and slow.</li>
          <li><strong>Human Factors & Failure Modes:</strong> Regulators evaluate how clinicians actually interact with your UI when the AI is uncertain—not just your test-set AUC.</li>
        </ul>
        <div class="article-callout">
          <strong>Practical Rule:</strong> Build a lightweight Design History File (DHF) alongside your Git repository. Treating compliance as clean engineering saves months during market-entry review.
        </div>
        <p>Having sat on both sides of the table—reviewing AI medical device dossiers at the Ministry of Health / FDA and building commercial VR health products at Ortho Game & Echosim—I've seen how early regulatory literacy turns compliance from a bottleneck into a competitive moat.</p>
      `
    },
    {
      id: "serious-games-mri-anxiety",
      title: "Reducing Pediatric MRI Anxiety with Serious Games: Inside Echosim",
      category: "Healthcare VR",
      date: "Feb 2026",
      readTime: "4 min read",
      tags: ["Serious Games", "MRI", "Unity", "Health Tech"],
      excerpt: "Why loud acoustic pulses and claustrophobic scanner bores lead to failed pediatric scans—and how playful VR familiarization helps children stay calm without sedation.",
      body: `
        <p>For a young child, an MRI room looks and sounds intimidating: a narrow tunnel, strict instructions to lie completely still, and loud rhythmic knocking noises. Anxiety often leads to movement artifacts, aborted scans, or costly general anesthesia.</p>
        <h4>Turning Preparation into Play</h4>
        <p>Through <strong>Ortho Game and Echosim</strong>, we designed VR-based MRI familiarization experiences that let children explore a virtual scanner room at their own pace before their appointment:</p>
        <ul>
          <li><strong>Gradual Sensory Desensitization:</strong> Introducing authentic MRI acoustic profiles in a gamified narrative reduces fear of the unknown.</li>
          <li><strong>Stillness Mini-Games:</strong> Head-tracking feedback turns "staying still" into a rewarding game challenge rather than a stressful command.</li>
          <li><strong>Lower Clinical Friction:</strong> Better patient cooperation reduces rescan rates and eases stress on parents and radiology technicians alike.</li>
        </ul>
        <p>Whether in pediatric MRI preparation, acrophobia exposure therapy (<em>BarBam</em>), or frozen-shoulder rehabilitation, the best serious games hide evidence-based clinical mechanics inside genuinely engaging interactive design.</p>
      `
    }
  ]
};
