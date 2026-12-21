import React, { useState, useEffect } from 'react';
import { 
  MonitorPlay, Briefcase, GraduationCap, Code, Layers, 
  User, Cpu, Globe, Mail, Phone, ArrowLeft, 
  ExternalLink, ChevronRight, MessageSquare, Sparkles, Box, Menu, X,
  PenTool, Users, CheckCircle2,
  Calendar, MapPin, Palette, Video, Film, Gamepad2, PlayCircle, Headphones,
  Tv, Languages
} from 'lucide-react';

// --- ICONOS PERSONALIZADOS ---
const WhatsAppIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
  );

const LinkedinIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

// --- DICCIONARIO BILINGÜE Y BASE DE DATOS COMPLETA ---
const content = {
  en: {
    nav: { home: "Home", portfolio: "Portfolio", experience: "Experience & Journey", education: "Education" },
    hero: {
      greeting: "Hello, I'm",
      portfolioBadge: "Professional portfolio",
      expertIn: "Focus areas:",
      moreAboutMe: "Leadership and community"
    },
    buttons: {
      whatsapp: "WhatsApp",
      email: "Email",
      copied: "Copied!",
      linkedin: "LinkedIn",
      backToHome: "Back to Home",
      backTo: "Back to",
      explore: "Explore",
      viewProjects: "View projects",
      viewFunctionLetter: "View certificate of services",
      viewDiploma: "View diploma",
      viewCertificate: "View certificate"
    },
    ui: {
      softwareUsed: "Software used:",
      softwareCampaign: "Software used:",
      pendingMaterial: "Visual Material Pending",
      docInProcess: "Document in progress",
      docNoLink: "The Google Drive link for this document has not been attached yet.",
      emptySection: "Section without projects",
      emptySub: "No projects added to this subcategory yet.",
      academicEducation: "Professional Education",
      coursesCerts: "Courses & Certifications",
      portfolioSubtitle: "Select one of my specialty areas to explore the projects, strategies, and developments I have carried out.",
      portfolioSubSubtitle: "Select one of the specific brands or areas to view the work done.",
      footerText: "© 2026 Santiago Mejía Sánchez.",
      designerRole: "Interactive Designer",
      integralProfile: "Comprehensive Professional Profile",
      integralDesc: "What I know, the tools I use and the skills I bring to strategy, digital transformation and AI projects.",
      academicTag: "Academic project",
      navPortfolioSub: "Strategy, AI, XR, web and design projects",
      navExperienceSub: "Trajectory and achievements",
      navEducationSub: "Education and certifications"
    },
    profileData: {
      profileImage: "/img/Foto.png", 
      name: "Santiago Mejía Sánchez",
      title: "Strategy, Digital Transformation & AI",
      contact: { whatsapp: "+57 3157898089", email: "santianchez20@gmail.com", linkedin: "Santiago Mejía Sánchez" },
      about: "Interactive Designer and Human Resources Technician focused on strategy and digital transformation. I connect business vision with the needs of users and members, and turn it into AI-powered solutions that improve operations and decision-making.",
      moreAboutMe: "My leadership started before my career. I worked in sales from age 15, and in 2020, as elected student representative (personero) of the Rosalía Suárez school, I represented the student leaders of Medellín at the inauguration ceremony with the City Hall and organized donations of technology equipment and food for students during the pandemic, which earned me recognition from the student leaders network of District 16. I am still active in public life: in 2025 I ran for Medellín's Municipal Youth Council with the MIRA Party, and I volunteer at the María Luisa de Moreno International Foundation (FIMLM), where I support audiovisual production and taught at its virtual campus.",
      highlights: [
        "Strategic planning and market analysis.",
        "Digital transformation and AI applied to processes.",
        "Team leadership and agile project management.",
        "Service and experience design for users and members."
      ],
      skillsGrouped: [
        {
          title: "Strategy and Management", icon: Briefcase, knowledgeLabel: "Knowledge",
          knowledge: ["Strategic planning (SWOT, PESTEL)", "Market analysis and segmentation", "Business model evaluation", "Agile project management", "Service and experience design", "Event planning"],
          toolsLabel: "Methods & Tools", tools: ["Scrum", "Design Thinking", "Design Sprint", "Content production calendar", "Trello"]
        },
        {
          title: "AI and Automation", icon: Cpu, knowledgeLabel: "Knowledge",
          knowledge: ["AI-powered hyperautomation", "AI assistants and agents", "Prompt engineering", "Digital transformation", "Process analysis"],
          toolsLabel: "Tools & Software", tools: ["Zoho One (CRM, Creator, Desk, SalesIQ and more)", "Google Workspace and Apps Script", "Gemini, ChatGPT and Claude (Advanced)", "Antigravity, Google AI Studio and Google Stitch", "Gemini Notebook, Google Flow and Google Flow Music"]
        },
        {
          title: "Design, Development and Multimedia", icon: Code, knowledgeLabel: "Knowledge",
          knowledge: ["UX/UI", "Web development (front-end)", "Object-oriented programming", "XR projects and virtual worlds", "Audiovisual and graphic production", "3D modeling and animation"],
          toolsLabel: "Tools & Software", tools: ["Visual Studio, Node.js and Git", "Unity, Spatial and XR Interaction Toolkit", "Adobe Suite and Affinity Suite", "Canva, CapCut and BandLab", "Autodesk Maya"]
        },
        {
          title: "Skills and Languages", icon: Globe, knowledgeLabel: "Skills",
          knowledge: ["Team leadership and development", "Strategic thinking and analysis", "Project planning and management", "Assertive communication and relationship building", "Training and coaching", "Adaptability and growth mindset"],
          toolsLabel: "Languages", tools: ["Spanish (Native)", "English (B1 / Oxford)", "Colombian Sign Language (Intermediate)"]
        }
      ],
      experience: [
        {
          tag: "Employment", company: "Fenalco Antioquia · Technology Department", period: "July 2026 - Present", role: "Digital Transformation & AI Analyst",
          description: [
            "Designed and built the AI system that produces the weekly GEFFA Floriculture Bulletin for the Eastern Antioquia office. It revived a discontinued publication, with automated fact-checking and human review, at no outsourcing cost.",
            "Segmented the market for Factible: classified about 540 ISIC (CIIU) codes by market line and organized more than 1 million records from Colombia's business registry (RUES) for the commercial strategy.",
            "Built a strategic management app in Zoho Creator that digitizes the federation's context analysis (SWOT, PESTEL, strategies and stakeholders).",
            "Produced with AI the promotional video for Corre la Voz, the members' referral initiative.",
            "Train and coach the federation's departments and businesses on using AI."
          ]
        },
        {
          tag: "Volunteering", company: "María Luisa de Moreno International Foundation (FIMLM)", period: "March 2026 - Present", role: "Audiovisual production volunteer and teacher",
          description: [
            "Part of the team behind the creative process and audiovisual content for social media, from planning to editing, supported by artificial intelligence.",
            "Taught at the foundation's free virtual campus in the second half of 2026."
          ]
        },
        {
          tag: "Professional internship", company: "Fenalco Antioquia", period: "January 2026 - July 2026", role: "Digital Services Assistant (Intern, EAFIT agreement)",
          description: [
            "Built Procrédito's support chatbot in Zoho SalesIQ, still in use on its website, WhatsApp line and companies portal. It serves citizens and companies and captures the details of companies that are not yet clients and adds them to the CRM's prospects database.",
            "Delivered two general AI training sessions for staff and coached the Legal and Human Resources teams.",
            "Identified, with the Eastern Antioquia office, the need behind the Floriculture Bulletin, and identified operational processes to automate at Procrédito.",
            "Built the first version of the strategic management app in Zoho Creator."
          ]
        },
        {
          tag: "Civic leadership", company: "MIRA Party · Medellín", period: "2025", role: "Candidate for the Municipal Youth Council",
          description: [
            "We organized 4 campaign events; I estimated and allocated their resources.",
            "After the campaign, I led one more event in my district as an active political leader."
          ]
        },
        {
          tag: "Talent immersion", company: "Forjas Bolívar · Talento EAFIT", period: "May 2024 - March 2025", role: "Web development talent immersion",
          description: [
            "400-hour program run by EAFIT University with Forjas Bolívar.",
            "Improved the company's website and gathered the requirements for a digital initiative."
          ],
          actionButton: { text: "View certificate", link: "/docs/FB.pdf" }
        },
        {
          tag: "Employment · part-time", company: "Zion International University – Bitway", period: "April 2024 - November 2025", role: "Digital Marketing Team Lead",
          description: [
            "As project manager, led the coordinators and production teams of three brands: ZIU, Zion TV and Iván Moreno's personal brand.",
            "Conducted market analysis and proposed business, product and digital marketing strategies for five brands.",
            "Designed and implemented a new content calendar to organize the team's production.",
            "Planned virtual events: schedule, timing and speakers."
          ],
          actionButton: { text: "View certificate of services", link: "/docs/Bitway.pdf" }
        },
        {
          tag: "Volunteering", company: "MIRA Party · Medellín", period: "June 2023 - October 2023", role: "Digital strategy volunteer",
          description: [
            "Developed and produced the social media strategy for a Local Administrative Board (JAL) campaign."
          ]
        },
        {
          tag: "Independent", company: "Independent Consultant", period: "June 2022 - Present", role: "Digital Strategy and Business",
          description: [
            "AI tutor for EAFIT University in Medellín City Hall's Estud-IA program (since December 2026).",
            "Digital transformation assessment and roadmap for RyC Representaciones (2025).",
            "Audiovisual production for the Libre Bra relaunch at Expo Belleza 2025.",
            "Visual identity for a Coltebienes real estate project (2024)."
          ]
        },
        {
          tag: "Student leadership", company: "Rosalía Suárez School · Medellín", period: "2020", role: "Elected Student Representative (Personero)",
          description: [
            "Represented the city's student leaders with the speech at the inauguration ceremony with Medellín City Hall.",
            "During the pandemic, organized a donation drive for technology equipment and food for students in need.",
            "Received recognition from the student leaders network of District 16."
          ]
        },
        {
          tag: "First job", company: "Perfumería Trivia", period: "2017 - 2019", role: "Sales associate",
          description: [
            "Customer service and direct sales on weekends and during the holiday season."
          ]
        }
      ],
      education: [
        { institution: "Universidad EAFIT", period: "July 2021 - December 2026", degree: "B.A. in Interactive Design", emphasis: "Emphasis in Service and Experience Design", type: "formal", link: "/docs/DiplomaEAFIT.pdf" },
        { institution: "SENA", period: "March 2019 - May 2021", degree: "Human Resources Technician", type: "formal", link: "/docs/Tecnica.pdf" },
        { institution: "CEPLEM", period: "2025", degree: "Basic Fundamentals of Applied Artificial Intelligence", type: "complementary", link: "/docs/IACeplem.pdf" },
        { institution: "Forjas Bolívar · Talento EAFIT", period: "2024 - 2025", degree: "Talent immersion, 400 hours (web development)", type: "complementary", link: "/docs/FB.pdf" },
        { institution: "MinTIC · Universidad Distrital", period: "2024", degree: "Artificial Intelligence Training (50 hours)", type: "complementary", link: "/docs/MintTIC.pdf" },
        { institution: "FIMLM", period: "2024", degree: "Entrepreneurial Awakening Course (150 hours)", type: "complementary", link: "/docs/DespertarE.pdf" }
      ],
      portfolioCategories: [
        {
          id: "estrategia-ia", title: "Strategy, AI and Automation", icon: Cpu,
          projects: [
            { title: "GEFFA Floriculture Bulletin", mediaType: "image", mediaUrl: "/img/boletin-geffa.jpg", mediaTop: true, links: [{ text: "Bulletin Oct 19, 2026", url: "/docs/BoletinGEFFA-2026-10-19.pdf" }, { text: "Bulletin Oct 26, 2026", url: "/docs/BoletinGEFFA-2026-10-26.pdf" }], description: "AI system that produces a weekly market intelligence bulletin for Fenalco Antioquia and the Group of Flower Exporters and Associated Growers (GEFFA). It collects and filters the sector's news, checks the facts against their sources and leaves the bulletin ready for human review. It revived a publication that had been suspended for lack of budget.", software: ["Google Apps Script", "Google Sheets", "Google Alerts", "Gemini"] },
            { title: "Corre la Voz video", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1z2eFfTn39U5CetkjfS4PQHXAYiSk4xv0/preview", description: "2.5-minute promotional video made entirely with AI for Corre la Voz, Fenalco Antioquia's referral initiative for members of its businesses. I was in charge of the strategy, script and production.", software: ["Generative AI"] },
            { title: "Strategic management app", mediaType: "text", icon: Briefcase, description: "Zoho Creator app that digitizes Fenalco Antioquia's internal and external context analysis: SWOT, PESTEL, strategic guidelines, prioritized strategies with follow-up, and stakeholders. It automates records and change control. Completed and pending rollout.", software: ["Zoho Creator"] },
            { title: "Procrédito support chatbot", mediaType: "text", icon: MessageSquare, description: "Support chatbot, still in use, for Procrédito, a Fenalco Antioquia business. It answers citizens and companies on the website, the WhatsApp line and the companies portal. When a company is not yet a client, it captures its details and adds them to the CRM's prospects database so the commercial team can follow up.", software: ["Zoho SalesIQ", "Zoho CRM"] },
            { title: "Market segmentation – Factible", mediaType: "text", icon: Layers, description: "Classification of about 540 ISIC (CIIU) codes into the business's market lines and sub-lines, and organization of more than 1 million records from Colombia's business registry (RUES) to guide the commercial strategy.", software: [] }
          ]
        },
        {
          id: "diseno-grafico", title: "Graphic Design", icon: Palette,
          projects: [
            { title: "CIO Branding (Coltebienes)", mediaType: "image", mediaUrl: "/img/CIO.png", description: "Visual identity for an emerging real estate project by Coltebienes focused on commercial warehouses: logo, isotype, color palette and a visual identity guide with uses and restrictions.", software: ["Adobe Illustrator", "Canva"] },
            { title: "Idetecno Branding", mediaType: "image", mediaUrl: "/img/Idetecno.png", description: "Creation of visual identity for a brand in the technology sector. The project encompassed logo and isotype design, selection of color palettes, and standardization of brand applications (correct and incorrect uses).", software: ["Adobe Illustrator", "Canva"] },
            { title: "Freelance E-card", mediaType: "image", mediaUrl: "/img/Moteros.jpg", description: "Design of a digital graphic piece (E-card) under a freelance request to promote a specialized motorcycling event, integrating AI tools into the creative process.", software: ["Gemini", "Canva"] },
            { title: "MIRA E-card", mediaType: "image", mediaUrl: "/img/Agradecimientos.png", description: "Conceptualization and design of a commemorative and thank-you E-card for the political campaign of candidate Clara Aída Villarraga.", software: ["Canva"] },
            { title: "Freelance E-card", mediaType: "image", mediaUrl: "/img/CharlaServiciod.png", description: "Design of an informative and convening E-card for an educational talk on the management and use of public services.", software: ["Canva"] },
            { title: "Freelance E-card", mediaType: "image", mediaUrl: "/img/CharlaEmpleo.png", description: "Creation of graphic material (E-card) for the dissemination of a training workshop aimed at employability and the development of new ventures.", software: ["Canva"] }
          ]
        },
        {
          id: "audiovisual", title: "Sound and Audiovisual Production", icon: Video, isFolder: true,
          options: [
            { id: "marketing-libre", title: "Libre Bra", icon: Briefcase },
            { id: "partido-mira", title: "Partido MIRA", icon: Users },
            { id: "zion-tv", title: "Zion TV", icon: Tv },
            { id: "produccion-sonora", title: "Sound Production", icon: Headphones }
          ]
        },
        {
          id: "animaciones", title: "Animation (academic projects)", icon: Film,
          projects: [
            { title: "3D Lipsync", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1N5-ULUbcX4ezwHp8WhzeyDtakAqukX3l/preview", description: "Development of a complete 'Character Rig', integrating a 3D animation focused on detailed lipsync of the characters.", software: ["Autodesk Maya"] },
            { title: "3D Animation: Basketball", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/17E7TWKmi5IKvxdEvrkh2xGDn7Cwdcj-2/preview", description: "3D animation simulating a character playing basketball. The project focused on detailed analysis and accurate recreation of organic human body movements and interacting objects.", software: ["Autodesk Maya"] },
            { title: "Bipedal Character Climbing", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1vp-iQDnggxdOW3Axmz2VagLlWGQXb75h/preview", description: "Practical animation exercise designed to analyze and simulate organic movements of a bipedal character, emphasizing fast motion dynamics and climbing physics on tiered structures.", software: ["Autodesk Maya"] },
            { title: "Animal Jump", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1Jo_Ai8s1oh63woASWLR-O_6y4D2e0sV1/preview", description: "Analog animation development followed by its implementation in Adobe Animate. The project consisted of a practical exercise to study and represent the evolution and principles of the digital animation process.", software: ["Analog Animation", "Adobe Animate"] },
            { title: "2D Flower Animation", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1bcSykfDQpYmArAum0U-oF8ZUnAOzqRIX/preview", description: "Practical two-dimensional animation exercise simulating the organic growth and development process of a flower, from its initial stem to full bloom.", software: ["Adobe Animate"] },
            { title: "Analog Bounce (Stop Motion)", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/14343MwxlwrKlS_lFpcdIcw8otVCup01N/preview", description: "Animation project using the traditional Stop Motion technique. The exercise focused on capturing and analyzing organic movements and bounce physics of an animated ball.", software: ["Mobile"] }
          ]
        },
        {
          id: "prototipos-unity", title: "Unity Prototypes (academic)", icon: Gamepad2,
          projects: [
            { title: "Interactive Space Render", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1pf7LSURh63RF98lkvUEGw0cbOH5rKlct/preview", description: "Design and development of an immersive virtual prototype for an interactive space. Project structured within the Interactive Design degree framework, integrating 3D environments and advanced interaction mechanics on extended platforms.", software: ["Unity", "Spatial", "C#"] },
            { title: "Cardjutsu Game", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/11Xa3c3GFPhFcQoiHN3HxY5OcIoWDHWl6/preview", description: "Development of a Virtual Reality (VR) video game prototype. The project covers the creation of the first level and a playable technical demo, optimized for VR headsets, implementing immersive manipulation and teleportation mechanics.", software: ["Unity", "XR Interaction Toolkit", "C#"] },
            { title: "Goldberg Machine", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1CXoImyAVtxVjoMw5w5w3assERvUx8Rxh/preview", description: "Simulation and programming of an automated Rube Goldberg Machine. The main development focus was on calibrating and testing complex physics, dynamic collisions, and logical structuring of objects within the graphic engine.", software: ["Unity", "C#"] },
            { title: "Multi-Scene Prototype", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1VzIgWzs4wfvUQYWeq_qJRzRGqva4nezV/preview", description: "Programming of an interactive prototype focused on User Interface (UI) development and systems architecture. Includes multiple functional scenes designed to test graphic performance, logic integration of the game loop, and the implementation of post-processing tools for the visual development of the prototype.", software: ["Unity", "C#"] },
            { title: "Go-U Game", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1F0mlXcOzEzzWX_0mHHwJoJihmoL4kbiv/preview", description: "Development of a recreational simulator recreating daily commutes to the university using various transportation methods. Modular navigation mechanics and spatial mobility logic were implemented in an interactive virtual environment.", software: ["Unity", "C#"] }
          ]
        }
      ],
      portfolioSubCategories: [
        {
          id: "marketing-libre", parentId: "audiovisual", title: "Libre Bra", icon: Briefcase, sharedLayout: true,
          sharedTitle: "Rebranding Audiovisual Campaign",
          sharedDescription: "Audiovisual production for the Libre Bra rebranding and relaunch at Expo Belleza 2025. The project is articulated in three key pieces: a historical documentary video recounting more than 20 years of commercial trajectory, a general promotional spot for the product catalog, and an instructional video demonstrating the correct use of the products. Post-production included video editing, motion graphics, and custom sound design.",
          sharedSoftware: ["Canva", "CapCut", "BandLab"],
          projects: [
            { title: "Historical Video (20 years)", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/12pLNuFFDek27E7GLOKl4lLvhLDX2GnsW/preview" },
            { title: "Commercial Spot", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1rnfoNJsUwcsUyHwddoaXxFyVO-Ljdfkb/preview" },
            { title: "Product Use Video", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1XuxFntw7CHXuQYDrCCrkRoLdDvXa0eql/preview" }
          ]
        },
        {
          id: "partido-mira", parentId: "audiovisual", title: "Partido MIRA", icon: Users,
          projects: [
            { title: "Mobility Video", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1IHxhZ2_X9NIAAjHGcUFcMXc3Mpzi4g_2/preview", description: "Video production and editing documenting a strategic mobility activity organized by the political party MIRA in one of the communes of Medellín.", software: ["CapCut"] },
            { title: "Children and Environment Video", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1z5cehXefK2shW860_LpcET6qdHnmdtb0/preview", description: "Video editing about a playful-educational journey in Medellín, aimed at raising awareness and positively impacting the child population on the importance of environmental care.", software: ["CapCut"] },
            { title: "Integration Video", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1_rCSxFuIRGbmCE9x0Oolh981vXUqh8Mg/preview", description: "Audiovisual production and assembly of a community integration event for the MIRA party in commune 16 of Medellín, highlighting the active participation of its members.", software: ["CapCut"] },
            { title: "Campaign Closing Video", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1aUDht6cpaqNgn9KiDn1jUeCbv3_pbRSu/preview", description: "Editing and production of the campaign closing video for candidate Clara Aída Villarraga, structured as a thank-you message to voters during the local elections in Medellín.", software: ["CapCut"] },
            { title: "Clara Villarraga Presentation Video", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/19VvEVxxA5JIa5z5uZRTZH27SLRtqNn_O/preview", description: "Production and editing of the official presentation and political campaign launch video of candidate Clara Aída Villarraga for local elections in the city of Medellín.", software: ["CapCut"] }
          ]
        },
        {
          id: "zion-tv", parentId: "audiovisual", title: "Zion TV", icon: Tv, sharedLayout: true,
          sharedTitle: "Zion TV Content Management and Production",
          sharedDescription: "Strategic development and executive production for the audiovisual division of the Zion TV brand from the Bitway group. The scope of work involved content planning, recording direction, and the entire pre-production, production, and post-production workflow, of which I edited two audiovisual pieces, apart from the general approach and strategy aimed at positioning the brand in digital ecosystems through the dissemination of curious and scientific data of common interest.",
          sharedSoftware: ["CapCut", "Canva"],
          projects: [
            { title: "Turmeric Video", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1u3ak06TUqRpD9UK7u-8MtEhGYxnNFiGK/preview" },
            { title: "Teamwork Video", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1XadQcaQQbi4gWUZE6DNxV6IxVV4VkZG-/preview" }
          ]
        },
        {
          id: "produccion-sonora", parentId: "audiovisual", title: "Sound Production", icon: Headphones, sharedLayout: true,
          sharedTitle: "Practical University Projects",
          sharedDescription: "Development of three practical sound production exercises designed to convey a narrative and communicative intent exclusively through audio, without any visual support. The project is articulated in three immersive stories that explore different atmospheres: the everydayness of a daily routine, the disruption of a normal day by a tragic event, and the acoustic recreation of a death story.",
          sharedSoftware: ["Audacity", "BandLab"],
          projects: [
            { title: "Daily Routine", mediaType: "audio", mediaUrl: "https://drive.google.com/file/d/1FAxniD0jfU-K7rkjbebiSWH4gC8Zm_up/preview" },
            { title: "Tragic Attack", mediaType: "audio", mediaUrl: "https://drive.google.com/file/d/1UyN2yhm50PsNU578XtYQrhk6OQGq0Eha/preview" },
            { title: "Story of a Death", mediaType: "audio", mediaUrl: "https://drive.google.com/file/d/1d4sD7FAH-n176JaLkbbFm2iF7-YfZRL_/preview" }
          ]
        }
      ]
    }
  },
  es: {
    nav: { home: "Inicio", portfolio: "Portafolio", experience: "Experiencia y trayectoria", education: "Formación" },
    hero: {
      greeting: "Hola, soy",
      portfolioBadge: "Portafolio profesional",
      expertIn: "Áreas de enfoque:",
      moreAboutMe: "Liderazgo y comunidad"
    },
    buttons: {
      whatsapp: "WhatsApp",
      email: "Email",
      copied: "¡Copiado!",
      linkedin: "LinkedIn",
      backToHome: "Volver al inicio",
      backTo: "Volver a",
      explore: "Explorar",
      viewProjects: "Ver proyectos",
      viewFunctionLetter: "Ver certificado de servicios",
      viewDiploma: "Visualizar diploma",
      viewCertificate: "Visualizar certificado"
    },
    ui: {
      softwareUsed: "Software utilizado:",
      softwareCampaign: "Software usado:",
      pendingMaterial: "Material Visual Pendiente",
      docInProcess: "Documento en proceso",
      docNoLink: "El enlace de Google Drive para este documento aún no ha sido vinculado.",
      emptySection: "Sección sin proyectos",
      emptySub: "No hay proyectos agregados en esta subcategoría aún.",
      academicEducation: "Educación Profesional",
      coursesCerts: "Cursos & Certificaciones",
      portfolioSubtitle: "Selecciona una de mis áreas de especialidad para explorar los proyectos, estrategias y desarrollos que he llevado a cabo.",
      portfolioSubSubtitle: "Selecciona una de las marcas o rubros específicos para ver el trabajo realizado.",
      footerText: "© 2026 Santiago Mejía Sánchez.",
      designerRole: "Diseñador Interactivo",
      integralProfile: "Perfil Profesional Integral",
      integralDesc: "Lo que sé, las herramientas que uso y las habilidades que aporto a proyectos de estrategia, transformación digital e IA.",
      academicTag: "Proyecto académico",
      navPortfolioSub: "Proyectos de estrategia, IA, XR, web y diseño",
      navExperienceSub: "Trayectoria y logros",
      navEducationSub: "Educación y certificaciones"
    },
    profileData: {
      profileImage: "/img/Foto.png", 
      name: "Santiago Mejía Sánchez",
      title: "Estrategia, Transformación Digital e IA",
      contact: { whatsapp: "+57 3157898089", email: "santianchez20@gmail.com", linkedin: "Santiago Mejía Sánchez" },
      about: "Diseñador Interactivo y Técnico en Recursos Humanos, enfocado en estrategia y transformación digital. Conecto la visión del negocio con las necesidades de usuarios y afiliados, y la convierto en soluciones con inteligencia artificial que mejoran la operación y la toma de decisiones.",
      moreAboutMe: "Mi liderazgo empezó antes de mi carrera. Trabajé en ventas desde los 15 años y en 2020, como personero estudiantil de la I.E. Rosalía Suárez, representé a los líderes estudiantiles de Medellín en el acto de posesión con la Alcaldía y gestioné donaciones de equipos tecnológicos y mercados para estudiantes durante la pandemia, lo que me valió un reconocimiento de la Red de Personeros y Líderes Estudiantiles de la Comuna 16. Sigo activo en la vida pública: en 2025 fui candidato al Consejo Municipal de Juventud de Medellín por el Partido MIRA, y soy voluntario de la Fundación Internacional María Luisa de Moreno (FIMLM), donde apoyo la producción audiovisual y fui docente de su campus virtual.",
      highlights: [
        "Planeación estratégica y análisis de mercado.",
        "Transformación digital e IA aplicada a procesos.",
        "Liderazgo de equipos y gestión de proyectos ágiles.",
        "Diseño de servicio y experiencia para usuarios y afiliados."
      ],
      skillsGrouped: [
        {
          title: "Estrategia y Gestión", icon: Briefcase, knowledgeLabel: "Conocimientos",
          knowledge: ["Planeación estratégica (DOFA, PESTEL)", "Análisis y segmentación de mercado", "Evaluación de modelos de negocio", "Gestión de proyectos ágiles", "Diseño de servicio y experiencia", "Planeación de eventos"],
          toolsLabel: "Metodologías y herramientas", tools: ["Scrum", "Design Thinking", "Design Sprint", "Parrilla de producción de contenido", "Trello"]
        },
        {
          title: "IA y Automatización", icon: Cpu, knowledgeLabel: "Conocimientos",
          knowledge: ["Hiperautomatización con IA", "Asistentes y agentes de IA", "Ingeniería de prompts", "Transformación digital", "Análisis de procesos"],
          toolsLabel: "Herramientas & Software", tools: ["Zoho One (CRM, Creator, Desk, SalesIQ y más)", "Google Workspace y Apps Script", "Gemini, ChatGPT y Claude (avanzado)", "Antigravity, Google AI Studio y Google Stitch", "Gemini Notebook, Google Flow y Google Flow Music"]
        },
        {
          title: "Diseño, Desarrollo y Multimedia", icon: Code, knowledgeLabel: "Conocimientos",
          knowledge: ["UX/UI", "Desarrollo web (front-end)", "Programación orientada a objetos", "Proyectos XR y universos virtuales", "Producción audiovisual y gráfica", "Modelado y animación 3D"],
          toolsLabel: "Herramientas & Software", tools: ["Visual Studio, Node.js y Git", "Unity, Spatial y XR Interaction Toolkit", "Suite Adobe y Suite Affinity", "Canva, CapCut y BandLab", "Autodesk Maya"]
        },
        {
          title: "Habilidades e Idiomas", icon: Globe, knowledgeLabel: "Habilidades",
          knowledge: ["Liderazgo y desarrollo de equipos", "Pensamiento estratégico y análisis", "Planeación y gestión de proyectos", "Comunicación asertiva y relacionamiento", "Formación y acompañamiento de personas", "Adaptabilidad y mentalidad de crecimiento"],
          toolsLabel: "Idiomas", tools: ["Español (Nativo)", "Inglés (B1 / Oxford)", "Lengua de señas colombiana (Intermedio)"]
        }
      ],
      experience: [
        {
          tag: "Empleo", company: "Fenalco Antioquia · Gerencia de Tecnología", period: "Julio 2026 - Actualidad", role: "Analista de Transformación Digital e Inteligencia Artificial",
          description: [
            "Diseñé y programé el sistema con IA que produce cada semana el Boletín GEFFA Floricultor para la Gerencia de Oriente. Recuperó un producto suspendido, con verificación de hechos y revisión humana, y sin costo de tercerización.",
            "Segmenté el mercado de Factible: clasifiqué unos 540 códigos CIIU por línea de mercado y organicé más de 1 millón de registros del RUES para la estrategia comercial.",
            "Desarrollé en Zoho Creator una aplicación de gestión estratégica que digitaliza el análisis de contexto de la federación (DOFA, PESTEL, estrategias y partes interesadas).",
            "Produje con IA el video promocional de Corre la Voz, la iniciativa de referidos para afiliados.",
            "Capacito y acompaño a las áreas y negocios de la federación en el uso de IA."
          ]
        },
        {
          tag: "Voluntariado", company: "Fundación Internacional María Luisa de Moreno (FIMLM)", period: "Marzo 2026 - Actualidad", role: "Voluntario en producción audiovisual y docente",
          description: [
            "Integro el equipo del proceso creativo y la producción de contenido audiovisual para redes sociales, desde la planeación hasta la edición, con apoyo de inteligencia artificial.",
            "Fui docente del campus virtual gratuito de la fundación en el segundo semestre de 2026."
          ]
        },
        {
          tag: "Práctica profesional", company: "Fenalco Antioquia", period: "Enero 2026 - Julio 2026", role: "Auxiliar de Servicios Digitales (Practicante, convenio EAFIT)",
          description: [
            "Creé en Zoho SalesIQ el chatbot de soporte de Procrédito, hoy en funcionamiento en su página web, su línea de WhatsApp y su portal de empresas. Atiende a ciudadanos y empresas y capta los datos de las empresas que aún no son clientes y los registra en la base de interesados del CRM.",
            "Di dos capacitaciones generales en IA a los colaboradores y acompañé a la Dirección Jurídica y a Gestión Humana.",
            "Identifiqué con la Gerencia de Oriente la necesidad del Boletín Floricultor, y en Procrédito procesos operativos para automatizar.",
            "Hice la primera versión de la aplicación de gestión estratégica en Zoho Creator."
          ]
        },
        {
          tag: "Liderazgo social", company: "Partido MIRA · Medellín", period: "2025", role: "Candidato al Consejo Municipal de Juventud",
          description: [
            "Organizamos 4 eventos de campaña; estimé y distribuí sus recursos.",
            "Después de la candidatura dirigí un evento más en mi comuna como líder político activo."
          ]
        },
        {
          tag: "Inmersión de talento", company: "Forjas Bolívar · Talento EAFIT", period: "Mayo 2024 - Marzo 2025", role: "Inmersión de talento en desarrollo web",
          description: [
            "Programa de 400 horas de la Universidad EAFIT con Forjas Bolívar.",
            "Desarrollé mejoras en su sitio web y levanté los requerimientos de una iniciativa digital."
          ],
          actionButton: { text: "Ver certificado", link: "/docs/FB.pdf" }
        },
        {
          tag: "Empleo · medio tiempo", company: "Zion International University – Bitway", period: "Abril 2024 - Noviembre 2025", role: "Líder de Equipos de Marketing Digital",
          description: [
            "Como project manager, dirigí a las coordinadoras y los equipos de producción de tres marcas: ZIU, Zion TV y la marca personal de Iván Moreno.",
            "Hice análisis de mercado y propuse estrategias de negocio, productos y marketing digital para cinco marcas.",
            "Diseñé e implementé una nueva parrilla de contenidos para ordenar la producción del equipo.",
            "Planifiqué eventos virtuales: agenda, tiempos y participantes."
          ],
          actionButton: { text: "Ver certificado de servicios", link: "/docs/Bitway.pdf" }
        },
        {
          tag: "Voluntariado", company: "Partido MIRA · Medellín", period: "Junio 2023 - Octubre 2023", role: "Voluntario en estrategia digital",
          description: [
            "Desarrollé y produje la estrategia territorial en redes sociales para una campaña a la Junta Administradora Local (JAL)."
          ]
        },
        {
          tag: "Independiente", company: "Consultor Independiente", period: "Junio 2022 - Actualidad", role: "Estrategia Digital y Negocios",
          description: [
            "Tutor de IA para la Universidad EAFIT en el programa Estud-IA de la Alcaldía de Medellín (desde diciembre de 2026).",
            "Diagnóstico de transformación digital y hoja de ruta para RyC Representaciones (2025).",
            "Producción audiovisual para el relanzamiento de Libre Bra en Expo Belleza 2025.",
            "Identidad visual para una iniciativa inmobiliaria de Coltebienes (2024)."
          ]
        },
        {
          tag: "Liderazgo estudiantil", company: "I.E. Rosalía Suárez · Belén, Medellín", period: "2020", role: "Personero estudiantil",
          description: [
            "Representé a los líderes estudiantiles de la ciudad con el discurso en el acto de posesión con la Alcaldía de Medellín.",
            "Durante la pandemia gestioné una donatón de equipos tecnológicos y la entrega de mercados a estudiantes que los necesitaban.",
            "Recibí un reconocimiento de la Red de Personeros y Líderes Estudiantiles de la Comuna 16."
          ]
        },
        {
          tag: "Primer empleo", company: "Perfumería Trivia", period: "2017 - 2019", role: "Asesor de ventas",
          description: [
            "Atención y venta directa a clientes los fines de semana y en temporadas de fin de año."
          ]
        }
      ],
      education: [
        { institution: "Universidad EAFIT", period: "Julio 2021 - Diciembre 2026", degree: "Diseñador Interactivo", emphasis: "Énfasis en Diseño de servicio y experiencia", type: "formal", link: "/docs/DiplomaEAFIT.pdf" },
        { institution: "SENA", period: "Marzo 2019 - Mayo 2021", degree: "Técnico en Recursos Humanos", type: "formal", link: "/docs/Tecnica.pdf" },
        { institution: "CEPLEM", period: "2025", degree: "Fundamentos básicos de la Inteligencia Artificial Aplicada", type: "complementary", link: "/docs/IACeplem.pdf" },
        { institution: "Forjas Bolívar · Talento EAFIT", period: "2024 - 2025", degree: "Inmersión de talento, 400 horas (desarrollo web)", type: "complementary", link: "/docs/FB.pdf" },
        { institution: "MinTIC · Universidad Distrital", period: "2024", degree: "Formación en Inteligencia Artificial (50 horas)", type: "complementary", link: "/docs/MintTIC.pdf" },
        { institution: "FIMLM", period: "2024", degree: "Curso Despertar Emprendedor (150 horas)", type: "complementary", link: "/docs/DespertarE.pdf" }
      ],
      portfolioCategories: [
        {
          id: "estrategia-ia", title: "Estrategia, IA y Automatización", icon: Cpu,
          projects: [
            { title: "Boletín GEFFA Floricultor", mediaType: "image", mediaUrl: "/img/boletin-geffa.jpg", mediaTop: true, links: [{ text: "Boletín 19 oct 2026", url: "/docs/BoletinGEFFA-2026-10-19.pdf" }, { text: "Boletín 26 oct 2026", url: "/docs/BoletinGEFFA-2026-10-26.pdf" }], description: "Sistema con IA que produce cada semana un boletín de inteligencia de mercados para Fenalco Antioquia y el Grupo de Exportadores de Flores y Floricultores Asociados (GEFFA). Recolecta y filtra las noticias del sector, verifica los hechos contra sus fuentes y deja el boletín listo para revisión humana. Recuperó un producto que estaba suspendido por falta de presupuesto.", software: ["Google Apps Script", "Google Sheets", "Google Alerts", "Gemini"] },
            { title: "Video Corre la Voz", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1z2eFfTn39U5CetkjfS4PQHXAYiSk4xv0/preview", description: "Video promocional de 2 minutos y medio, hecho por completo con IA, para Corre la Voz, la iniciativa de referidos de Fenalco Antioquia para los afiliados de sus negocios. Estuvieron a mi cargo la estrategia, el guion y la producción.", software: ["IA generativa"] },
            { title: "Aplicación de gestión estratégica", mediaType: "text", icon: Briefcase, description: "Aplicación en Zoho Creator que digitaliza el análisis de contexto interno y externo de Fenalco Antioquia: DOFA, PESTEL, directrices estratégicas, estrategias priorizadas con su seguimiento y partes interesadas. Automatiza los registros y el control de cambios. Terminada y pendiente de implementación.", software: ["Zoho Creator"] },
            { title: "Chatbot de soporte de Procrédito", mediaType: "text", icon: MessageSquare, description: "Chatbot de soporte, hoy en funcionamiento, para Procrédito, uno de los negocios de Fenalco Antioquia. Atiende a ciudadanos y empresas en la página web, la línea de WhatsApp y el portal de empresas. Cuando la empresa aún no es cliente, capta sus datos y los registra en la base de interesados del CRM para que el equipo comercial haga el seguimiento.", software: ["Zoho SalesIQ", "Zoho CRM"] },
            { title: "Segmentación de mercado – Factible", mediaType: "text", icon: Layers, description: "Clasificación de unos 540 códigos CIIU en las líneas y sublíneas de mercado del negocio, y organización de más de 1 millón de registros del RUES para orientar la estrategia comercial.", software: [] }
          ]
        },
        {
          id: "diseno-grafico", title: "Diseño gráfico", icon: Palette,
          projects: [
            { title: "Branding CIO (Coltebienes)", mediaType: "image", mediaUrl: "/img/CIO.png", description: "Identidad visual para un proyecto inmobiliario emergente de Coltebienes, centrado en bodegas comerciales: logotipo, isotipo, paleta de color y guía de identidad visual con usos y restricciones.", software: ["Adobe Illustrator", "Canva"] },
            { title: "Branding Idetecno", mediaType: "image", mediaUrl: "/img/Idetecno.png", description: "Creación de identidad visual para una marca del sector tecnológico. El proyecto abarcó el diseño de logotipo, isotipo, selección de paletas de colores y la estandarización de aplicaciones de marca (usos correctos e incorrectos).", software: ["Adobe Illustrator", "Canva"] },
            { title: "E-card Freelance", mediaType: "image", mediaUrl: "/img/Moteros.jpg", description: "Diseño de pieza gráfica digital (E-card) bajo requerimiento freelance para promocionar un evento especializado en motociclismo, integrando herramientas de IA en el proceso creativo.", software: ["Gemini", "Canva"] },
            { title: "E-card MIRA", mediaType: "image", mediaUrl: "/img/Agradecimientos.png", description: "Conceptualización y diseño de E-card conmemorativa y de agradecimiento para la campaña política de la candidata Clara Aída Villarraga.", software: ["Canva"] },
            { title: "E-card Freelance", mediaType: "image", mediaUrl: "/img/CharlaServiciod.png", description: "Diseño de E-card informativa y de convocatoria para una charla pedagógica sobre la gestión y uso de servicios públicos.", software: ["Canva"] },
            { title: "E-card Freelance", mediaType: "image", mediaUrl: "/img/CharlaEmpleo.png", description: "Creación de material gráfico (E-card) para la difusión de un taller de capacitación orientado a la empleabilidad y el desarrollo de nuevos emprendimientos.", software: ["Canva"] }
          ]
        },
        {
          id: "audiovisual", title: "Producción sonora y audiovisual", icon: Video, isFolder: true,
          options: [
            { id: "marketing-libre", title: "Libre Bra", icon: Briefcase },
            { id: "partido-mira", title: "Partido MIRA", icon: Users },
            { id: "zion-tv", title: "Zion TV", icon: Tv },
            { id: "produccion-sonora", title: "Producción Sonora", icon: Headphones }
          ]
        },
        {
          id: "animaciones", title: "Animación (proyectos académicos)", icon: Film,
          projects: [
            { title: "Lipsync 3D", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1N5-ULUbcX4ezwHp8WhzeyDtakAqukX3l/preview", description: "Desarrollo de un 'Character Rig' completo, integrando una animación 3D enfocada en la sincronización labial (lipsync) detallada de los personajes.", software: ["Autodesk Maya"] },
            { title: "Animación 3D: Baloncesto", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/17E7TWKmi5IKvxdEvrkh2xGDn7Cwdcj-2/preview", description: "Animación 3D que simula a un personaje jugando baloncesto. El proyecto se centró en el análisis detallado y la recreación precisa de los movimientos orgánicos del cuerpo humano y de los objetos interactuantes.", software: ["Autodesk Maya"] },
            { title: "Escalada de Personaje Bípedo", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1vp-iQDnggxdOW3Axmz2VagLlWGQXb75h/preview", description: "Ejercicio práctico de animación diseñado para analizar y simular los movimientos orgánicos de un personaje bípedo, con énfasis en dinámicas de movimiento rápido y la física de escalada en estructuras escalonadas.", software: ["Autodesk Maya"] },
            { title: "Salto de Animal", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1Jo_Ai8s1oh63woASWLR-O_6y4D2e0sV1/preview", description: "Desarrollo análogo de animación seguido de su implementación en Adobe Animate. El proyecto consistió en un ejercicio práctico para estudiar y representar la evolución y los principios del proceso de animación digital.", software: ["Animación Análoga", "Adobe Animate"] },
            { title: "Animación 2D de Flor", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1bcSykfDQpYmArAum0U-oF8ZUnAOzqRIX/preview", description: "Ejercicio práctico de animación bidimensional que simula el proceso de crecimiento y desarrollo orgánico de una flor, desde su tallo inicial hasta su floración completa.", software: ["Adobe Animate"] },
            { title: "Rebote Análogo (Stop Motion)", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/14343MwxlwrKlS_lFpcdIcw8otVCup01N/preview", description: "Proyecto de animación utilizando la técnica tradicional de Stop Motion. El ejercicio se enfocó en capturar y analizar los movimientos orgánicos y las físicas de rebote de una pelota animada.", software: ["Celular"] }
          ]
        },
        {
          id: "prototipos-unity", title: "Prototipos Unity (académicos)", icon: Gamepad2,
          projects: [
            { title: "Render de espacio interactivo", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1pf7LSURh63RF98lkvUEGw0cbOH5rKlct/preview", description: "Diseño y desarrollo de un prototipo virtual inmersivo para un espacio interactivo. Proyecto estructurado dentro del marco de la carrera de Diseño Interactivo, integrando entornos tridimensionales y mecánicas de interacción avanzadas en plataformas extendidas.", software: ["Unity", "Spatial", "C#"] },
            { title: "Juego Cardjutsu", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/11Xa3c3GFPhFcQoiHN3HxY5OcIoWDHWl6/preview", description: "Desarrollo de un prototipo de videojuego en Realidad Virtual (VR). El proyecto abarca la creación del primer nivel y una demo técnica jugable, optimizada para visores VR, implementando mecánicas de manipulación y teletransporte inmersivo.", software: ["Unity", "XR Interaction Toolkit", "C#"] },
            { title: "Máquina de Goldberg", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1CXoImyAVtxVjoMw5w5w3assERvUx8Rxh/preview", description: "Simulación y programación de una Máquina de Rube Goldberg automatizada. El enfoque principal del desarrollo radicó en la calibración y el testeo de físicas complejas, colisiones dinámicas y estructuración lógica de los objetos dentro del motor gráfico.", software: ["Unity", "C#"] },
            { title: "Prototipo Multi-Escena", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1VzIgWzs4wfvUQYWeq_qJRzRGqva4nezV/preview", description: "Programación de un prototipo interactivo enfocado en el desarrollo de la interfaz de usuario (UI) y la arquitectura de sistemas. Incluye múltiples escenas funcionales diseñadas para testear el rendimiento gráfico, la integración lógica del ciclo de juego, y la implementación de herramientas de post-procesamiento para el desarrollo visual del prototipo.", software: ["Unity", "C#"] },
            { title: "Juego Go-U", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1F0mlXcOzEzzWX_0mHHwJoJihmoL4kbiv/preview", description: "Desarrollo de un simulador lúdico que recrea los trayectos diarios hacia la universidad utilizando diversos medios de transporte. Se implementaron mecánicas de navegación modular y lógicas de movilidad espacial en un entorno virtual interactivo.", software: ["Unity", "C#"] }
          ]
        }
      ],
      portfolioSubCategories: [
        {
          id: "marketing-libre", parentId: "audiovisual", title: "Libre Bra", icon: Briefcase, sharedLayout: true,
          sharedTitle: "Campaña Audiovisual de Rebranding",
          sharedDescription: "Producción audiovisual para el rebranding y relanzamiento de Libre Bra en Expo Belleza 2025. El proyecto se articula en tres piezas clave: un video histórico documental que relata más de 20 años de trayectoria comercial, un spot publicitario general del catálogo de productos, y un video instructivo específico detallando el uso correcto de los productos. La postproducción incluyó edición de video, motion graphics y diseño sonoro a medida.",
          sharedSoftware: ["Canva", "CapCut", "BandLab"],
          projects: [
            { title: "Video Histórico (20 años)", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/12pLNuFFDek27E7GLOKl4lLvhLDX2GnsW/preview" },
            { title: "Spot Comercial", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1rnfoNJsUwcsUyHwddoaXxFyVO-Ljdfkb/preview" },
            { title: "Video Uso de productos", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1XuxFntw7CHXuQYDrCCrkRoLdDvXa0eql/preview" }
          ]
        },
        {
          id: "partido-mira", parentId: "audiovisual", title: "Partido MIRA", icon: Users,
          projects: [
            { title: "Video de Movilidad", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1IHxhZ2_X9NIAAjHGcUFcMXc3Mpzi4g_2/preview", description: "Producción y edición de video documentando una actividad estratégica de movilidad organizada por el partido político MIRA en una de las comunas de la ciudad de Medellín.", software: ["CapCut"] },
            { title: "Video Niños y Medio Ambiente", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1z5cehXefK2shW860_LpcET6qdHnmdtb0/preview", description: "Edición de video sobre una jornada lúdico-educativa en Medellín, orientada a concientizar e impactar positivamente a la población infantil sobre la importancia del cuidado del medio ambiente.", software: ["CapCut"] },
            { title: "Video de Integración", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1_rCSxFuIRGbmCE9x0Oolh981vXUqh8Mg/preview", description: "Producción y montaje audiovisual de un evento de integración comunitaria del partido MIRA en la comuna 16 de Medellín, resaltando la participación activa de sus integrantes.", software: ["CapCut"] },
            { title: "Video Cierre de Campaña", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1aUDht6cpaqNgn9KiDn1jUeCbv3_pbRSu/preview", description: "Edición y producción del video de cierre de campaña para la candidata Clara Aída Villarraga, estructurado como un mensaje de agradecimiento a los electores durante los comicios locales en Medellín.", software: ["CapCut"] },
            { title: "Video Presentación Clara Villarraga", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/19VvEVxxA5JIa5z5uZRTZH27SLRtqNn_O/preview", description: "Producción y edición del video oficial de presentación y lanzamiento de campaña política de la candidata Clara Aída Villarraga para las elecciones locales en la ciudad de Medellín.", software: ["CapCut"] }
          ]
        },
        {
          id: "zion-tv", parentId: "audiovisual", title: "Zion TV", icon: Tv, sharedLayout: true,
          sharedTitle: "Gestión y producción de contenido Zion TV",
          sharedDescription: "Desarrollo estratégico y producción ejecutiva para la división audiovisual de la marca Zion TV del grupo Bitway. El alcance del trabajo involucró el planteamiento de contenido, dirección de grabación y el flujo completo de preproducción, producción y postproducción, de las cuales pude desarrollar la edición de dos piezas audiovisuales, aparte del planteamiento y la estrategia general destinadas al posicionamiento de la marca en ecosistemas digitales a través de la divulgación de datos curiosos y científicos del interés común.",
          sharedSoftware: ["CapCut", "Canva"],
          projects: [
            { title: "Video sobre la cúrcuma", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1u3ak06TUqRpD9UK7u-8MtEhGYxnNFiGK/preview" },
            { title: "Video sobre trabajo en equipo", mediaType: "video", mediaUrl: "https://drive.google.com/file/d/1XadQcaQQbi4gWUZE6DNxV6IxVV4VkZG-/preview" }
          ]
        },
        {
          id: "produccion-sonora", parentId: "audiovisual", title: "Producción Sonora", icon: Headphones, sharedLayout: true,
          sharedTitle: "Trabajos Universitarios de Práctica",
          sharedDescription: "Desarrollo de tres ejercicios prácticos de producción sonora diseñados para transmitir una narrativa y una intención comunicativa exclusivamente a través del audio, prescindiendo de cualquier apoyo visual. El proyecto se articula en tres relatos inmersivos que exploran diferentes atmósferas: la cotidianidad de una rutina diaria, la disrupción de un día normal por un evento trágico, y la recreación acústica de una historia de muerte.",
          sharedSoftware: ["Audacity", "BandLab"],
          projects: [
            { title: "Rutina Diaria", mediaType: "audio", mediaUrl: "https://drive.google.com/file/d/1FAxniD0jfU-K7rkjbebiSWH4gC8Zm_up/preview" },
            { title: "Ataque Trágico", mediaType: "audio", mediaUrl: "https://drive.google.com/file/d/1UyN2yhm50PsNU578XtYQrhk6OQGq0Eha/preview" },
            { title: "Historia de una Muerte", mediaType: "audio", mediaUrl: "https://drive.google.com/file/d/1d4sD7FAH-n176JaLkbbFm2iF7-YfZRL_/preview" }
          ]
        }
      ]
    }
  }
};

// --- COMPONENTS ---

const BackgroundEffects = () => (
  <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
    <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-cyan-600/20 blur-[120px] animate-pulse" />
    <div className="absolute bottom-[-10%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-indigo-600/20 blur-[100px]" style={{ animationDuration: '4s' }} />
  </div>
);

const SectionHeader = ({ title, icon: Icon, onBack, backText, t }) => (
  <div className="flex items-center justify-between mb-12 animate-fade-in-down border-b border-white/10 pb-6">
    <div className="flex items-center gap-4">
      <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.2)]">
        <Icon className="w-8 h-8 text-cyan-400" />
      </div>
      <h2 className="text-3xl md:text-5xl font-montserrat font-extrabold text-white tracking-tight">{title}</h2>
    </div>
    <button 
      onClick={onBack}
      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-gray-300 hover:text-white group font-inter font-medium"
    >
      <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
      <span className="hidden sm:inline">{backText || t.buttons.backToHome}</span>
    </button>
  </div>
);

const NavCard = ({ title, subtitle, icon: Icon, color, borderColor, textColor, onClick }) => (
  <button 
    onClick={onClick}
    className={`group relative text-left p-8 rounded-3xl bg-slate-900/50 border border-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${borderColor} overflow-hidden`}
  >
    <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
    <div className="relative z-10 flex flex-col h-full justify-between gap-8">
      <div className={`p-4 rounded-2xl bg-white/5 w-fit ${textColor}`}>
        <Icon className="w-8 h-8" />
      </div>
      <div>
        <h3 className="text-2xl font-montserrat font-bold text-white mb-2 group-hover:translate-x-1 transition-transform">{title}</h3>
        <p className="text-gray-400 font-inter group-hover:text-gray-300 transition-colors">{subtitle}</p>
      </div>
    </div>
  </button>
);

// --- VIEWS ---

const HomeView = ({ setView, onCopyEmail, emailCopied, t }) => {
  const profileData = t.profileData;
  return (
    <div className="animate-fade-in relative z-10 w-full max-w-7xl mx-auto flex flex-col gap-16">
      
      {/* Hero Section - Arquitectura Grid Avanzada (Órdenes y Alineación Independiente) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-12 items-start mt-10 md:mt-20">
        
        {/* BLOQUE A: Saludo (Desktop: Arriba Izquierda | Mobile: 1ro) */}
        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 order-1 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-inter font-medium tracking-wide w-fit">
            <Sparkles className="w-4 h-4" />
            {t.hero.portfolioBadge}
          </div>
          
          <h1 className="text-5xl md:text-7xl font-montserrat font-extrabold text-white tracking-tight leading-tight">
            {t.hero.greeting} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
              Santiago Mejía.
            </span>
          </h1>
        </div>

        {/* BLOQUE B: Imagen y Botones (Desktop: Derecha, alineado abajo ras con ras | Mobile: 2do) */}
        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-3 order-2 flex flex-col gap-3 w-full max-w-md mx-auto lg:ml-auto lg:self-end mt-8 lg:mt-0 mb-4 lg:mb-0">
          {/* Imagen de perfil estructurada con proporción exacta 861x983 */}
          <div className="w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative group aspect-[861/983] bg-slate-900/50 flex items-center justify-center">
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent z-10 opacity-80 group-hover:opacity-60 transition-opacity pointer-events-none"></div>
             
             {profileData.profileImage ? (
               <img 
                 src={profileData.profileImage} 
                 alt={profileData.name} 
                 className="w-full h-full object-cover relative z-0 group-hover:scale-105 transition-transform duration-700"
               />
             ) : (
               <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 z-0">
                 <User className="w-16 h-16 text-cyan-500/20 group-hover:scale-110 transition-transform duration-500 mb-3" />
                 <span className="text-[10px] font-inter text-gray-400 uppercase tracking-widest text-center px-4">Espacio para Fotografía</span>
                 <span className="text-[9px] font-inter text-gray-600 mt-1">861 x 983 px</span>
               </div>
             )}
          </div>

          {/* Botones de contacto proporcionales y compactos */}
          <div className="grid grid-cols-3 gap-2 w-full font-inter font-medium">
            <a href={`https://wa.me/${profileData.contact.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-1.5 py-3 px-1 rounded-xl bg-white/5 hover:bg-indigo-500/10 border border-white/10 hover:border-indigo-500/50 text-white transition-all group shadow-lg hover:shadow-indigo-500/20 text-center">
              <WhatsAppIcon className="w-5 h-5 group-hover:text-indigo-400 transition-colors" />
              <span className="text-[8px] sm:text-[10px] uppercase tracking-wider w-full truncate px-1">{t.buttons.whatsapp}</span>
            </a>
            <button onClick={onCopyEmail} className="flex flex-col items-center justify-center gap-1.5 py-3 px-1 rounded-xl bg-white/5 hover:bg-indigo-500/10 border border-white/10 hover:border-indigo-500/50 text-white transition-all group shadow-lg hover:shadow-indigo-500/20 w-full text-center">
              <Mail className={`w-5 h-5 transition-colors ${emailCopied ? 'text-indigo-400' : 'group-hover:text-indigo-400'}`} />
              <span className={`text-[8px] sm:text-[10px] uppercase tracking-wider w-full truncate px-1 transition-colors ${emailCopied ? 'text-indigo-400' : ''}`}>{emailCopied ? t.buttons.copied : t.buttons.email}</span>
            </button>
            <a href="https://www.linkedin.com/in/santiago-mejía-sánchez-0a63162bb" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-1.5 py-3 px-1 rounded-xl bg-white/5 hover:bg-indigo-500/10 border border-white/10 hover:border-indigo-500/50 text-white transition-all group shadow-lg hover:shadow-indigo-500/20 text-center">
              <LinkedinIcon className="w-5 h-5 group-hover:text-indigo-400 transition-colors" />
              <span className="text-[8px] sm:text-[10px] uppercase tracking-wider w-full truncate px-1">{t.buttons.linkedin}</span>
            </a>
          </div>
        </div>

        {/* BLOQUE C: Cargo y Descripción (Desktop: Medio Izquierda | Mobile: 3ro) */}
        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 order-3 flex flex-col gap-4 lg:mt-6">
          <h2 className="text-2xl md:text-3xl font-montserrat font-bold text-gray-400">
            {profileData.title}
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl leading-relaxed font-inter">
            {profileData.about}
          </p>
        </div>

        {/* BLOQUE D: Experto en (Desktop: Abajo Izquierda | Mobile: 4to) */}
        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-3 order-4 lg:mt-6">
          <div className="relative w-full rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl p-8 overflow-hidden group shadow-lg h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 rounded-3xl pointer-events-none group-hover:opacity-70 transition-opacity" />
            <Box className="w-10 h-10 text-cyan-400 mb-5 relative z-10" />
            <h3 className="text-xl md:text-2xl font-montserrat font-bold text-white mb-4 relative z-10">{t.hero.expertIn}</h3>
            <ul className="space-y-3 font-inter relative z-10">
              {profileData.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm md:text-base text-gray-300">
                  <ChevronRight className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* BLOQUE E: Un poco más de mí (Ancho completo, última fila siempre) */}
        <div className="lg:col-span-12 lg:row-start-4 order-5 w-full mt-6 lg:mt-10">
          <div className="p-8 rounded-3xl bg-slate-900/40 border border-white/5 relative overflow-hidden group hover:border-indigo-500/30 transition-colors shadow-lg">
             <div className="absolute left-0 top-0 w-1 h-full bg-indigo-500/50" />
             <div className="flex items-center gap-3 mb-4">
               <User className="w-6 h-6 text-indigo-400" />
               <h3 className="text-sm font-montserrat font-extrabold text-indigo-400 tracking-widest uppercase">{t.hero.moreAboutMe}</h3>
             </div>
             <p className="text-sm md:text-base text-gray-300 leading-relaxed font-inter max-w-none">
               {profileData.moreAboutMe}
             </p>
          </div>
        </div>

      </section>

      {/* Main Navigation Options (Llamativas) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        <NavCard 
          title={t.nav.portfolio} 
          subtitle={t.ui.navPortfolioSub}
          icon={MonitorPlay}
          color="from-cyan-500/20 to-blue-500/20"
          borderColor="hover:border-cyan-400/50"
          textColor="text-cyan-400"
          onClick={() => setView('portfolio')}
        />
        <NavCard 
          title={t.nav.experience} 
          subtitle={t.ui.navExperienceSub}
          icon={Briefcase}
          color="from-indigo-500/20 to-purple-500/20"
          borderColor="hover:border-indigo-400/50"
          textColor="text-indigo-400"
          onClick={() => setView('experience')}
        />
        <NavCard 
          title={t.nav.education} 
          subtitle={t.ui.navEducationSub}
          icon={GraduationCap}
          color="from-emerald-500/20 to-teal-500/20"
          borderColor="hover:border-emerald-400/50"
          textColor="text-emerald-400"
          onClick={() => setView('education')}
        />
      </section>

      {/* Skills Snapshot */}
      <section className="py-16 border-t border-white/10 w-full">
        <div className="flex flex-col gap-10">
          <div>
            <h3 className="text-3xl font-montserrat font-bold text-white mb-3 flex items-center gap-3">
              <Cpu className="w-8 h-8 text-indigo-400" /> {t.ui.integralProfile}
            </h3>
            <p className="text-gray-400 font-inter max-w-2xl text-lg">
              {t.ui.integralDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-6 items-stretch font-inter">
            {profileData.skillsGrouped.map((group, idx) => {
              const Icon = group.icon;
              return (
                <div key={idx} className="bg-slate-900/40 border border-white/5 p-5 xl:p-6 rounded-3xl hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1 shadow-lg flex flex-col h-full">
                  <div className="flex items-start gap-3 mb-4 h-[4.5rem] shrink-0">
                    <div className="p-2 bg-white/5 border border-white/10 text-white rounded-xl shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-base xl:text-lg font-montserrat font-bold text-white leading-tight">{group.title}</h4>
                  </div>
                  <div className="flex flex-col flex-grow">
                    <div className="min-h-[14.5rem] lg:min-h-[18rem] xl:min-h-[16.5rem] shrink-0 flex flex-col">
                      {group.knowledge && group.knowledge.length > 0 && (
                        <div>
                          <h5 className="text-[10px] font-montserrat font-extrabold text-teal-400 uppercase tracking-widest mb-3">
                            {group.knowledgeLabel}
                          </h5>
                          <ul className="space-y-2.5">
                            {group.knowledge.map((item, itemIdx) => (
                              <li key={itemIdx} className="flex items-start gap-2.5 text-gray-300 group/item">
                                <CheckCircle2 className="w-3.5 h-3.5 text-teal-500/60 shrink-0 mt-0.5 group-hover/item:text-teal-400 transition-colors" />
                                <span className="text-xs font-medium leading-relaxed group-hover/item:text-white transition-colors">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    {group.knowledge?.length > 0 && group.tools?.length > 0 && (
                      <div className="w-full h-px bg-white/10 my-4 shrink-0" />
                    )}
                    <div className="flex-1 flex flex-col">
                      {group.tools && group.tools.length > 0 && (
                        <div>
                          <h5 className="text-[10px] font-montserrat font-extrabold text-purple-400 uppercase tracking-widest mb-3">
                            {group.toolsLabel}
                          </h5>
                          <ul className="space-y-2.5">
                            {group.tools.map((item, itemIdx) => (
                              <li key={itemIdx} className="flex items-start gap-2.5 text-gray-300 group/item">
                                <Box className="w-3.5 h-3.5 text-purple-500/60 shrink-0 mt-0.5 group-hover/item:text-purple-400 transition-colors" />
                                <span className="text-xs font-medium leading-relaxed group-hover/item:text-white transition-colors">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

const ExperienceView = ({ setView, onOpenPdf, t }) => (
  <div className="animate-fade-in relative z-10 w-full max-w-5xl mx-auto py-10">
    <SectionHeader title={t.nav.experience} icon={Briefcase} onBack={() => setView('home')} t={t} />
    
    <div className="space-y-12 pl-6 md:pl-0 font-inter mt-10">
      {t.profileData.experience.map((exp, idx) => (
        <div key={idx} className="relative pl-8 md:pl-0 group">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-[-3rem] w-px bg-gradient-to-b from-indigo-500 via-indigo-500/30 to-transparent md:-translate-x-1/2" />
          <div className="absolute left-[-5px] md:left-1/2 top-6 w-3 h-3 rounded-full bg-indigo-400 shadow-[0_0_15px_rgba(129,140,248,1)] border-2 border-slate-950 md:-translate-x-[6px] group-hover:scale-150 transition-transform duration-300" />

          <div className={`md:w-1/2 ${idx % 2 === 0 ? 'md:pr-16' : 'md:pl-16 md:ml-auto'}`}>
            <div className="bg-slate-900/40 border border-white/5 p-8 rounded-3xl backdrop-blur-sm hover:border-indigo-500/40 transition-all duration-300 group-hover:bg-slate-800/60 group-hover:-translate-y-1 shadow-lg">
              {exp.tag && (
                <span className="inline-block mb-4 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-[10px] font-montserrat font-bold tracking-widest uppercase">{exp.tag}</span>
              )}
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="w-4 h-4 text-indigo-400" />
                <span className="text-indigo-400 font-montserrat font-bold text-sm tracking-widest uppercase">{exp.period}</span>
              </div>
              <h3 className="text-2xl font-montserrat font-extrabold text-white mb-2">{exp.role}</h3>
              <div className="flex items-center gap-2 mb-6">
                <MapPin className="w-4 h-4 text-gray-400" />
                <h4 className="text-md font-medium text-gray-400 uppercase tracking-wide">{exp.company}</h4>
              </div>
              {Array.isArray(exp.description) ? (
                <ul className="space-y-3 border-t border-white/10 pt-4">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 leading-relaxed text-sm md:text-base">
                      <ChevronRight className="w-4 h-4 text-indigo-400 shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-300 leading-relaxed text-sm md:text-base border-t border-white/10 pt-4">
                  {exp.description}
                </p>
              )}
              
              {exp.actionButton && (
                <div className="flex">
                  <button onClick={() => onOpenPdf(exp.actionButton.link, `${t.buttons.viewFunctionLetter} - ${exp.company}`)} className="inline-flex items-center gap-2 mt-6 text-xs font-montserrat font-bold text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 transition-colors uppercase tracking-widest border border-indigo-500/30 hover:border-indigo-400 px-4 py-2.5 rounded-lg w-fit">
                    {exp.actionButton.text} <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const EducationView = ({ setView, onOpenPdf, t }) => (
  <div className="animate-fade-in relative z-10 w-full max-w-6xl mx-auto py-10">
    <SectionHeader title={t.nav.education} icon={GraduationCap} onBack={() => setView('home')} t={t} />
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 font-inter mt-10">
      <div>
        <h3 className="text-2xl font-montserrat font-extrabold text-white mb-8 flex items-center gap-3 border-b border-white/10 pb-4">
          <Globe className="w-6 h-6 text-teal-400" /> {t.ui.academicEducation}
        </h3>
        <div className="space-y-6">
          {t.profileData.education.filter(e => e.type === 'formal').map((edu, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-slate-900/40 border border-teal-900/30 hover:border-teal-500/50 transition-all duration-300 hover:-translate-y-1 group flex flex-col">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                <div>
                  <h4 className="text-xl font-montserrat font-bold text-white group-hover:text-teal-300 transition-colors">{edu.degree}</h4>
                  {edu.emphasis && <p className="text-sm text-teal-300/80 font-inter mt-1">{edu.emphasis}</p>}
                </div>
                <span className="inline-block px-3 py-1 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-bold tracking-widest uppercase whitespace-nowrap">
                  {edu.period}
                </span>
              </div>
              <p className="text-gray-400 flex items-center gap-2 mb-6"><MapPin className="w-4 h-4"/>{edu.institution}</p>
              
              {/* Nota (énfasis, grado) y botón del diploma pueden mostrarse juntos */}
              {edu.note && (
                <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-montserrat font-bold text-gray-400 bg-white/5 px-4 py-2.5 rounded-lg w-fit mb-4 border border-white/10">
                  {edu.note}
                </span>
              )}
              {edu.link && (
                <button onClick={() => onOpenPdf(edu.link, `Diploma - ${edu.degree}`)} className="inline-flex items-center gap-2 text-xs font-montserrat font-bold text-teal-400 hover:text-teal-300 hover:bg-teal-500/10 transition-colors uppercase tracking-widest border border-teal-500/30 hover:border-teal-400 px-4 py-2.5 rounded-lg w-fit mt-auto">
                  {t.buttons.viewDiploma} <ExternalLink className="w-3 h-3" />
                </button>
              )}

            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-montserrat font-extrabold text-white mb-8 flex items-center gap-3 border-b border-white/10 pb-4">
          <Layers className="w-6 h-6 text-indigo-400" /> {t.ui.coursesCerts}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {t.profileData.education.filter(e => e.type === 'complementary').map((edu, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-indigo-500/40 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full group">
              <div>
                <h4 className="text-base font-montserrat font-bold text-gray-200 mb-3 leading-snug group-hover:text-indigo-300 transition-colors">{edu.degree}</h4>
                <p className="text-indigo-400 text-sm font-medium">{edu.institution}</p>
              </div>
              <span className="text-gray-400 text-xs font-montserrat font-bold mt-5 block tracking-widest uppercase mb-5">{edu.period}</span>
              <button onClick={() => onOpenPdf(edu.link, `Certificado - ${edu.degree}`)} className="inline-flex items-center gap-2 text-[10px] font-montserrat font-bold text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 transition-colors uppercase tracking-widest border border-indigo-500/30 hover:border-indigo-400 px-3 py-2 rounded-lg w-fit mt-auto">
                {t.buttons.viewCertificate} <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const PortfolioView = ({ setView, t }) => {
  return (
    <div className="animate-fade-in relative z-10 w-full max-w-6xl mx-auto py-10">
      <SectionHeader title={t.nav.portfolio} icon={MonitorPlay} onBack={() => setView('home')} t={t} />
      
      <p className="text-gray-400 font-inter text-lg mb-12 max-w-3xl leading-relaxed">
        {t.ui.portfolioSubtitle}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {t.profileData.portfolioCategories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button 
              key={cat.id} 
              onClick={() => setView(`category-${cat.id}`)}
              className="group flex flex-col items-center text-center p-8 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-cyan-500/50 hover:bg-slate-800/60 transition-all duration-300 hover:-translate-y-2 shadow-lg"
            >
              <div className="w-20 h-20 mb-6 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-cyan-400 group-hover:scale-110 group-hover:border-cyan-500/30 transition-all duration-500 shadow-[0_0_0_rgba(6,182,212,0)] group-hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                <Icon className="w-10 h-10" />
              </div>
              <h3 className="text-lg xl:text-xl font-montserrat font-bold text-white mb-6 leading-tight">{cat.title}</h3>
              <div className="mt-auto inline-flex items-center gap-2 text-xs font-montserrat font-extrabold uppercase tracking-widest text-gray-400 group-hover:text-cyan-400 transition-colors">
                {t.buttons.explore} <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const CategoryDetailView = ({ setView, categoryId, t, onOpenImage }) => {
  const category = t.profileData.portfolioCategories.find(c => c.id === categoryId);
  const Icon = category?.icon || Box;

  if (category?.isFolder) {
    return (
      <div className="animate-fade-in relative z-10 w-full max-w-6xl mx-auto py-10">
        <SectionHeader title={category.title} icon={Icon} onBack={() => setView('portfolio')} backText={`${t.buttons.backTo} ${t.nav.portfolio}`} t={t} />
        <p className="text-gray-400 font-inter text-lg mb-12 max-w-3xl leading-relaxed">
          {t.ui.portfolioSubSubtitle}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {category.options.map((opt) => {
            const OptIcon = opt.icon;
            return (
              <button
                key={opt.id}
                onClick={() => setView(`subcategory-${opt.id}`)}
                className="group flex flex-col items-center text-center p-8 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-cyan-500/50 hover:bg-slate-800/60 transition-all duration-300 hover:-translate-y-2 shadow-lg"
              >
                <div className="w-20 h-20 mb-6 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-cyan-400 group-hover:scale-110 group-hover:border-cyan-500/30 transition-all duration-500 shadow-[0_0_0_rgba(6,182,212,0)] group-hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                  <OptIcon className="w-10 h-10" />
                </div>
                <h3 className="text-lg xl:text-xl font-montserrat font-bold text-white mb-6 leading-tight">{opt.title}</h3>
                <div className="mt-auto inline-flex items-center gap-2 text-xs font-montserrat font-extrabold uppercase tracking-widest text-gray-400 group-hover:text-cyan-400 transition-colors">
                  {t.buttons.viewProjects} <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in relative z-10 w-full max-w-6xl mx-auto py-10">
      <SectionHeader title={category?.title || "Proyectos"} icon={Icon} onBack={() => setView('portfolio')} backText={`${t.buttons.backTo} ${t.nav.portfolio}`} t={t} />
      
      {category?.projects && category.projects.length > 0 ? (
        <>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {category.projects.filter(p => p.mediaType !== 'text').map((project, idx) => (
            <div key={idx} className="bg-slate-900/40 border border-white/5 rounded-3xl overflow-hidden flex flex-col hover:border-cyan-500/30 transition-all shadow-lg group">
              <div className="w-full aspect-video bg-slate-950 relative border-b border-white/5 flex items-center justify-center overflow-hidden group/media">
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10 opacity-80 pointer-events-none" />
                 
                 {project.mediaType === 'icon' ? (
                   <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-cyan-500/15 via-slate-900 to-indigo-500/20 z-0">
                     {project.icon && <project.icon className="w-20 h-20 text-cyan-400/70 group-hover:scale-110 transition-transform duration-500" />}
                   </div>
                 ) : !project.mediaUrl ? (
                   <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 z-0">
                     <Box className="w-12 h-12 text-cyan-500/20 group-hover:scale-110 transition-transform duration-500 mb-3" />
                     <span className="text-[10px] font-inter text-gray-400 uppercase tracking-widest">{t.ui.pendingMaterial}</span>
                   </div>
                 ) : (
                   <>
                     {project.mediaType === 'image' && (
                        <img onClick={() => onOpenImage(project.mediaUrl, project.title)} src={project.mediaUrl} alt={project.title} className={`w-full h-full object-cover ${project.mediaTop ? 'object-top' : ''} group-hover:scale-105 transition-transform duration-700 relative z-0 cursor-pointer`} />
                     )}
                     {project.mediaType === 'video' && (
                        <iframe src={project.mediaUrl} className="w-full h-full border-0 absolute inset-0 z-0" allow="autoplay; encrypted-media" allowFullScreen title={project.title}></iframe>
                     )}
                     {project.mediaType === 'audio' && (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900/20 to-slate-950 p-6 relative z-0">
                           <Headphones className="w-16 h-16 text-indigo-500/20 absolute mb-10" />
                           <iframe src={project.mediaUrl} className="w-full h-24 border-0 relative z-10 mt-auto" allow="autoplay" title={project.title}></iframe>
                        </div>
                     )}
                   </>
                 )}
              </div>

              <div className="p-8 flex flex-col flex-grow font-inter">
                <h4 className="text-2xl font-montserrat font-bold text-white mb-3">{project.title}</h4>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed flex-grow">{project.description}</p>
                {project.links?.length > 0 && <div className="flex flex-wrap gap-3 mb-6">
                   {project.links.map(link => (
                     <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold rounded-lg hover:bg-cyan-500/20 transition-colors">
                       {link.text} <ExternalLink className="w-3 h-3" />
                     </a>
                   ))}
                </div>}
                {project.software?.length > 0 && <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5">
                   <span className="text-[10px] text-gray-400 font-montserrat font-extrabold uppercase tracking-widest w-full mb-1">{t.ui.softwareUsed}</span>
                   {project.software.map(soft => (
                     <span key={soft} className="px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs rounded-lg font-medium">
                       {soft}
                     </span>
                   ))}
                </div>}
              </div>
            </div>
          ))}
        </div>
        {category.projects.some(p => p.mediaType === 'text') && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {category.projects.filter(p => p.mediaType === 'text').map((project, idx) => (
              <div key={idx} className="bg-slate-900/40 border border-white/5 rounded-3xl p-7 flex flex-col hover:border-cyan-500/30 transition-all shadow-lg font-inter">
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5">
                  {project.icon && <project.icon className="w-5 h-5 text-cyan-400" />}
                </div>
                <h4 className="text-lg font-montserrat font-bold text-white mb-3">{project.title}</h4>
                <p className="text-gray-400 text-sm mb-5 leading-relaxed flex-grow">{project.description}</p>
                {project.software?.length > 0 && <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {project.software.map(soft => (
                    <span key={soft} className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs rounded-lg font-medium">{soft}</span>
                  ))}
                </div>}
              </div>
            ))}
          </div>
        )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-white/10 rounded-3xl bg-white/5 mt-10">
          <Icon className="w-16 h-16 text-cyan-500/30 mb-6" />
          <h3 className="text-2xl font-montserrat font-bold text-white mb-3">{t.ui.emptySection}</h3>
        </div>
      )}
    </div>
  );
};

const SubcategoryDetailView = ({ setView, subcategoryId, t, onOpenImage }) => {
  const subcategory = t.profileData.portfolioSubCategories.find(c => c.id === subcategoryId);
  const parentCategory = t.profileData.portfolioCategories.find(c => c.id === subcategory?.parentId);
  const Icon = subcategory?.icon || Box;

  return (
    <div className="animate-fade-in relative z-10 w-full max-w-6xl mx-auto py-10">
      <SectionHeader 
        title={subcategory?.title || "Proyectos"} 
        icon={Icon} 
        onBack={() => setView(`category-${subcategory?.parentId}`)} 
        backText={`${t.buttons.backTo} ${parentCategory?.title}`} 
        t={t}
      />
      
      {subcategory?.projects && subcategory.projects.length > 0 ? (
        subcategory.sharedLayout ? (
          <div className="bg-slate-900/40 border border-white/5 rounded-3xl overflow-hidden p-6 md:p-10 hover:border-cyan-500/30 transition-all shadow-lg group">
            <h3 className="text-2xl md:text-3xl font-montserrat font-bold text-white mb-4">{subcategory.sharedTitle}</h3>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed font-inter mb-8">{subcategory.sharedDescription}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {subcategory.projects.map((project, idx) => (
                <div key={idx} className="flex flex-col gap-3">
                  <h4 className="text-cyan-400 font-montserrat font-bold text-xs md:text-sm tracking-wide uppercase text-center">{project.title}</h4>
                  <div className="w-full aspect-video bg-slate-950 relative border border-white/10 rounded-xl overflow-hidden group/media shadow-md">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10 opacity-80 pointer-events-none" />
                    
                    {!project.mediaUrl ? (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 z-0">
                        <Box className="w-8 h-8 text-cyan-500/20 group-hover:scale-110 transition-transform duration-500 mb-2" />
                        <span className="text-[9px] font-inter text-gray-400 uppercase tracking-widest text-center px-2">{t.ui.pendingMaterial}</span>
                      </div>
                    ) : (
                      <>
                        {project.mediaType === 'image' && (
                            <img onClick={() => onOpenImage(project.mediaUrl, project.title)} src={project.mediaUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 relative z-0 cursor-pointer" />
                        )}
                        {project.mediaType === 'video' && (
                            <iframe src={project.mediaUrl} className="w-full h-full border-0 absolute inset-0 z-0" allow="autoplay; encrypted-media" allowFullScreen title={project.title}></iframe>
                        )}
                        {project.mediaType === 'audio' && (
                            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900/20 to-slate-950 p-4 relative z-0">
                              <Headphones className="w-10 h-10 text-indigo-500/20 absolute mb-6" />
                              <iframe src={project.mediaUrl} className="w-full h-16 border-0 relative z-10 mt-auto" allow="autoplay" title={project.title}></iframe>
                            </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-6 border-t border-white/10">
               <span className="text-[10px] text-gray-400 font-montserrat font-extrabold uppercase tracking-widest w-full mb-1">{t.ui.softwareCampaign}</span>
               {subcategory.sharedSoftware.map(soft => (
                 <span key={soft} className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs rounded-xl font-bold tracking-wide">
                   {soft}
                 </span>
               ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {subcategory.projects.map((project, idx) => (
              <div key={idx} className="bg-slate-900/40 border border-white/5 rounded-3xl overflow-hidden flex flex-col hover:border-cyan-500/30 transition-all shadow-lg group">
                <div className="w-full aspect-video bg-slate-950 relative border-b border-white/5 flex items-center justify-center overflow-hidden group/media">
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10 opacity-80 pointer-events-none" />
                   
                   {!project.mediaUrl ? (
                     <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 z-0">
                       <Box className="w-12 h-12 text-cyan-500/20 group-hover:scale-110 transition-transform duration-500 mb-3" />
                       <span className="text-[10px] font-inter text-gray-400 uppercase tracking-widest">{t.ui.pendingMaterial}</span>
                     </div>
                   ) : (
                     <>
                       {project.mediaType === 'image' && (
                          <img onClick={() => onOpenImage(project.mediaUrl, project.title)} src={project.mediaUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 relative z-0 cursor-pointer" />
                       )}
                       {project.mediaType === 'video' && (
                          <iframe src={project.mediaUrl} className="w-full h-full border-0 absolute inset-0 z-0" allow="autoplay; encrypted-media" allowFullScreen title={project.title}></iframe>
                       )}
                       {project.mediaType === 'audio' && (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900/20 to-slate-950 p-6 relative z-0">
                             <Headphones className="w-16 h-16 text-indigo-500/20 absolute mb-10" />
                             <iframe src={project.mediaUrl} className="w-full h-24 border-0 relative z-10 mt-auto" allow="autoplay" title={project.title}></iframe>
                          </div>
                       )}
                     </>
                   )}
                </div>

                <div className="p-8 flex flex-col flex-grow font-inter">
                  <h4 className="text-2xl font-montserrat font-bold text-white mb-3">{project.title}</h4>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed flex-grow">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5">
                     <span className="text-[10px] text-gray-400 font-montserrat font-extrabold uppercase tracking-widest w-full mb-1">{t.ui.softwareUsed}</span>
                     {project.software.map(soft => (
                       <span key={soft} className="px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs rounded-lg font-medium">
                         {soft}
                       </span>
                     ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-white/10 rounded-3xl bg-white/5 mt-10">
          <Icon className="w-16 h-16 text-cyan-500/30 mb-6" />
          <h3 className="text-2xl font-montserrat font-bold text-white mb-3">{t.ui.emptySection}</h3>
          <p className="text-gray-400 font-inter max-w-md">{t.ui.emptySub}</p>
        </div>
      )}
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [language, setLanguage] = useState(() => (typeof navigator !== 'undefined' && navigator.language && !navigator.language.toLowerCase().startsWith('es') ? 'en' : 'es')); // Español por defecto; inglés si el navegador no está en español
  
  // Objeto de traducciones actual
  const t = content[language];

  const [pdfModal, setPdfModal] = useState({ isOpen: false, url: "", title: "" });

  const handleOpenPdf = (url, title) => {
    setPdfModal({ isOpen: true, url, title });
  };

  const handleClosePdf = () => {
    setPdfModal({ isOpen: false, url: "", title: "" });
  };

  const [imageModal, setImageModal] = useState({ isOpen: false, url: "", title: "" });

  const handleOpenImage = (url, title) => {
    setImageModal({ isOpen: true, url, title });
  };

  const handleCloseImage = () => {
    setImageModal({ isOpen: false, url: "", title: "" });
  };

  const handleCopyEmail = (e) => {
    e.preventDefault();
    const textArea = document.createElement("textarea");
    textArea.value = t.profileData.contact.email;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 3000);
    } catch (err) {
      console.error('Error copying email', err);
    }
    document.body.removeChild(textArea);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-inter selection:bg-cyan-500/30">
      <BackgroundEffects />

      {imageModal.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm" onClick={handleCloseImage}></div>
          <div className="relative max-w-6xl w-full max-h-[90vh] flex flex-col items-center justify-center animate-fade-in-down z-10">
            <div className="w-full flex justify-between items-center mb-4">
              <h3 className="text-white font-montserrat font-bold text-lg tracking-widest uppercase">{imageModal.title}</h3>
              <button onClick={handleCloseImage} className="text-gray-400 hover:text-white transition-colors p-2 bg-white/5 hover:bg-white/10 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>
            <img src={imageModal.url} alt={imageModal.title} className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl border border-white/10" />
          </div>
        </div>
      )}

      {pdfModal.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={handleClosePdf}></div>
          <div className="relative bg-slate-900 border border-white/10 rounded-2xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden animate-fade-in-down">
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-slate-950/50">
              <div className="flex items-center gap-3">
                <Box className="w-5 h-5 text-cyan-400" />
                <h3 className="text-white font-montserrat font-bold text-xs sm:text-sm tracking-widest uppercase">{pdfModal.title}</h3>
              </div>
              <button onClick={handleClosePdf} className="text-gray-400 hover:text-white transition-colors p-2 bg-white/5 hover:bg-white/10 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 w-full bg-slate-950 relative">
              {pdfModal.url && pdfModal.url !== "#" ? (
                <iframe src={pdfModal.url} className="w-full h-full border-0 absolute inset-0" allow="autoplay" title="Visor PDF"></iframe>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 bg-slate-900/50">
                  <Box className="w-16 h-16 text-indigo-500/20 mb-4 animate-pulse" />
                  <h4 className="text-lg font-montserrat font-bold text-white mb-2">{t.ui.docInProcess}</h4>
                  <p className="text-gray-400 font-inter max-w-sm text-sm">{t.ui.docNoLink}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {emailCopied && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-in-down pointer-events-none">
          <div className="bg-slate-900 border border-indigo-500/50 text-white px-6 py-3 rounded-full shadow-[0_0_20px_rgba(99,102,241,0.4)] flex items-center gap-3 font-inter font-medium text-sm">
            <CheckCircle2 className="w-5 h-5 text-indigo-400" />
            {t.buttons.copied}
          </div>
        </div>
      )}
      
      {/* Top Bar */}
      <nav className="relative z-20 border-b border-white/5 bg-slate-950/80 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-default">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-500 flex items-center justify-center text-white font-montserrat font-extrabold text-xl shadow-[0_0_15px_rgba(99,102,241,0.4)]">
              S
            </div>
            <div>
              <h1 className="font-montserrat font-bold text-white tracking-widest uppercase text-sm">Santiago Mejía</h1>
              <p className="text-[10px] text-gray-400 font-inter uppercase tracking-widest mt-0.5">{t.ui.designerRole}</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-xs font-montserrat font-bold uppercase tracking-widest text-gray-400">
             <button onClick={() => setCurrentView('home')} className={`hover:text-white transition-colors pb-1 border-b-2 ${currentView === 'home' ? 'border-cyan-400 text-white' : 'border-transparent'}`}>{t.nav.home}</button>
             <button onClick={() => setCurrentView('portfolio')} className={`hover:text-white transition-colors pb-1 border-b-2 ${currentView === 'portfolio' ? 'border-cyan-400 text-white' : 'border-transparent'}`}>{t.nav.portfolio}</button>
             <button onClick={() => setCurrentView('experience')} className={`hover:text-white transition-colors pb-1 border-b-2 ${currentView === 'experience' ? 'border-cyan-400 text-white' : 'border-transparent'}`}>{t.nav.experience}</button>
             <button onClick={() => setCurrentView('education')} className={`hover:text-white transition-colors pb-1 border-b-2 ${currentView === 'education' ? 'border-cyan-400 text-white' : 'border-transparent'}`}>{t.nav.education}</button>
             
             {/* Toggle de Idioma Desktop */}
             <div className="flex items-center bg-white/5 border border-white/10 rounded-lg p-1 ml-4">
                <button onClick={() => setLanguage('en')} className={`px-2 py-1 rounded-md transition-colors ${language === 'en' ? 'bg-indigo-500/20 text-indigo-400' : 'hover:text-white'}`}>EN</button>
                <button onClick={() => setLanguage('es')} className={`px-2 py-1 rounded-md transition-colors ${language === 'es' ? 'bg-cyan-500/20 text-cyan-400' : 'hover:text-white'}`}>ES</button>
             </div>
          </div>

          <div className="flex items-center gap-4 md:hidden">
            {/* Toggle de Idioma Mobile */}
            <div className="flex items-center bg-white/5 border border-white/10 rounded-lg p-1">
              <button onClick={() => setLanguage('en')} className={`px-2 py-1 text-xs font-montserrat font-bold rounded-md transition-colors ${language === 'en' ? 'bg-indigo-500/20 text-indigo-400' : 'text-gray-400'}`}>EN</button>
              <button onClick={() => setLanguage('es')} className={`px-2 py-1 text-xs font-montserrat font-bold rounded-md transition-colors ${language === 'es' ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-400'}`}>ES</button>
            </div>
            <button 
              className="p-2 text-gray-400 hover:text-white transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="absolute top-20 left-0 w-full bg-slate-900/95 backdrop-blur-xl border-b border-white/10 md:hidden flex flex-col shadow-2xl animate-fade-in-down z-50">
            <button onClick={() => { setCurrentView('home'); setIsMobileMenuOpen(false); }} className={`p-4 text-left font-montserrat font-bold text-xs uppercase tracking-widest border-b border-white/5 ${currentView === 'home' ? 'text-cyan-400 bg-white/5' : 'text-gray-300 hover:bg-white/5'}`}>
              {t.nav.home}
            </button>
            <button onClick={() => { setCurrentView('portfolio'); setIsMobileMenuOpen(false); }} className={`p-4 text-left font-montserrat font-bold text-xs uppercase tracking-widest border-b border-white/5 ${currentView === 'portfolio' ? 'text-cyan-400 bg-white/5' : 'text-gray-300 hover:bg-white/5'}`}>
              {t.nav.portfolio}
            </button>
            <button onClick={() => { setCurrentView('experience'); setIsMobileMenuOpen(false); }} className={`p-4 text-left font-montserrat font-bold text-xs uppercase tracking-widest border-b border-white/5 ${currentView === 'experience' ? 'text-cyan-400 bg-white/5' : 'text-gray-300 hover:bg-white/5'}`}>
              {t.nav.experience}
            </button>
            <button onClick={() => { setCurrentView('education'); setIsMobileMenuOpen(false); }} className={`p-4 text-left font-montserrat font-bold text-xs uppercase tracking-widest ${currentView === 'education' ? 'text-cyan-400 bg-white/5' : 'text-gray-300 hover:bg-white/5'}`}>
              {t.nav.education}
            </button>
          </div>
        )}
      </nav>

      <main className="px-6 py-10 min-h-[calc(100vh-5rem)]">
        {currentView === 'home' && <HomeView setView={setCurrentView} onCopyEmail={handleCopyEmail} emailCopied={emailCopied} t={t} />}
        {currentView === 'portfolio' && <PortfolioView setView={setCurrentView} t={t} />}
        {currentView.startsWith('category-') && <CategoryDetailView setView={setCurrentView} categoryId={currentView.replace('category-', '')} t={t} onOpenImage={handleOpenImage} />}
        {currentView.startsWith('subcategory-') && <SubcategoryDetailView setView={setCurrentView} subcategoryId={currentView.replace('subcategory-', '')} t={t} onOpenImage={handleOpenImage} />}
        {currentView === 'experience' && <ExperienceView setView={setCurrentView} onOpenPdf={handleOpenPdf} t={t} />}
        {currentView === 'education' && <EducationView setView={setCurrentView} onOpenPdf={handleOpenPdf} t={t} />}
      </main>

      <footer className="relative z-20 border-t border-white/5 bg-slate-950 py-10 text-center text-gray-400 text-xs font-montserrat tracking-widest uppercase">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 gap-6">
          <p>{t.ui.footerText}</p>
          
          <div className="flex items-center gap-6">
            <a href={`https://wa.me/${t.profileData.contact.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300">
              <WhatsAppIcon className="w-5 h-5" />
            </a>
            <button onClick={handleCopyEmail} aria-label={t.buttons.email} className="text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300">
              <Mail className="w-5 h-5" />
            </button>
            <a href="https://www.linkedin.com/in/santiago-mejía-sánchez-0a63162bb" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300">
              <LinkedinIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Montserrat:wght@700;800&display=swap');
        
        .font-montserrat { font-family: 'Montserrat', sans-serif; }
        .font-inter { font-family: 'Inter', sans-serif; }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
        .animate-fade-in-down { animation: fadeInDown 0.4s ease-out forwards; }
      `}} />
    </div>
  );
}