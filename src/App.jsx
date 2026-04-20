import React, { useState, useEffect } from 'react';
import { 
  MonitorPlay, Briefcase, GraduationCap, Code, Layers, 
  User, Cpu, Globe, Mail, Phone, ArrowLeft, 
  ExternalLink, ChevronRight, Sparkles, Box, Menu, X,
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

  const InstagramIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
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
    nav: { home: "Home", portfolio: "Portfolio", experience: "Experience", education: "Education" },
    hero: {
      greeting: "Hello, I'm",
      portfolioBadge: "2026 Portfolio",
      expertIn: "Expert in:",
      moreAboutMe: "A bit more about me"
    },
    buttons: {
      whatsapp: "WhatsApp",
      email: "Email",
      copied: "Copied!",
      linkedin: "LinkedIn",
      instagram: "Instagram",
      backToHome: "Back to Home",
      backTo: "Back to",
      explore: "Explore",
      viewProjects: "View projects",
      viewFunctionLetter: "View function letter",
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
      designerRole: "Experience Designer",
      integralProfile: "Comprehensive Professional Profile",
      integralDesc: "A detailed breakdown of my technical knowledge, software proficiency, strategic management, and human skills."
    },
    profileData: {
      profileImage: "/img/Foto.png", 
      name: "Santiago Mejía Sánchez",
      title: "Digital Experiences Architect",
      contact: { whatsapp: "+57 3157898089", email: "santianchez20@gmail.com", linkedin: "Santiago Mejía Sánchez" },
      about: "Professional focused on connecting business vision with the end user through interactive 360° solutions. Passionate about transforming ideas into products with human, technological, and commercial impact.",
      moreAboutMe: "I am an active and helpful young professional. I am part of the María Luisa de Moreno International Foundation (FIMLM), where I integrate the team responsible for the creative process and audiovisual content development for social media, working transversally with all creation teams from content planning and production to editing and review of the final material, strongly implementing Artificial Intelligence developments. Additionally, I work as a teacher in the free virtual campus provided by the foundation internationally.",
      highlights: [
        "Design of immersive experiences (XR, apps, web).",
        "Project leadership with agile methodologies and coordination of large teams.",
        "Technical development of diverse digital products.",
        "Digital content strategy: multimedia and transmedia production."
      ],
      skillsGrouped: [
        {
          title: "Technological and Interactive Development", icon: Code, knowledgeLabel: "Knowledge",
          knowledge: ["Web development", "UX/UI", "Object-oriented programming", "Virtual universes", "XR Projects"],
          toolsLabel: "Tools & Software", tools: ["Visual Studio", "Node.js", "Git", "Antigravity", "Unity", "Spatial", "XR Interaction toolkit"]
        },
        {
          title: "Design, Audiovisual and 3D Creation", icon: PenTool, knowledgeLabel: "Knowledge",
          knowledge: ["Graphic development", "Audiovisual production", "Sound design", "Multimedia editing", "3D Modeling and animation"],
          toolsLabel: "Tools & Software", tools: ["Adobe Suite", "Affinity Suite", "Canva", "CapCut", "Bandlab", "AutoDesk Maya"]
        },
        {
          title: "Business Management and Strategy", icon: Briefcase, knowledgeLabel: "Knowledge",
          knowledge: ["Digital strategist", "Digital transformation", "Business models", "Project management", "Design Thinking", "Design Sprint"],
          toolsLabel: "Tools & Software", tools: ["Zoho One (Advanced)", "Google Workspace", "Gemini (Expert)", "Trello"]
        },
        {
          title: "Other Knowledge", icon: Globe, knowledgeLabel: "Skills",
          knowledge: ["Leadership, empathy and mediation", "Analytical vision and adaptability", "Growth mindset", "Assertive communication", "Problem solving", "Creativity"],
          toolsLabel: "Languages", tools: ["Spanish (Native)", "English (B1 / Oxford)", "Colombian Sign Language (Intermediate)"]
        }
      ],
      experience: [
        {
          company: "Fenalco Antioquia", period: "January 2026 - July 2026", role: "Digital Services Assistant",
          description: "Lead the comprehensive digital transformation and strategic artificial intelligence adoption process throughout the federation, providing cross-sectional support to all areas and businesses. Created and developed specialized AI gems and agents for different roles and departments, while actively collaborating in internal technological and operational solutions using the Zoho One suite."
        },
        {
          company: "Bitway Group / ZIU University", period: "April 2024 - November 2025", role: "Project Lead / Growth Marketing",
          description: "Lead project development: planning and management of online events, generating convertible leads; growth marketing strategy and analysis for 5 brands; and direction of digital marketing teams for 3 brands, significantly improving audiovisual quality and video engagement.",
          actionButton: { text: "View function letter", link: "/docs/Bitway.pdf" }
        },
        {
          company: "Freelance", period: "June 2022 - Present", role: "Digital Strategy and Transformation Consultant",
          description: "Consulting, advisory, and business model evaluation for a diverse portfolio of clients in Real Estate, Political Parties, Underwear, and Content Creation sectors. Led digital transformation and brand strategy projects for a Regulatory Affairs firm (INVIMA/LATAM registrations), optimizing internal workflows and improving positioning through immersive projects."
        },
        {
          company: "Partido MIRA", period: "June 2023 - October 2023", role: "Digital Campaign Strategist",
          description: "Develop and produce the JAL territorial campaign strategy focused on social media, creating high-quality content and increasing follower growth."
        }
      ],
      education: [
        { institution: "Universidad EAFIT", period: "July 2021 - Present", degree: "Interactive Design (9 semesters)", type: "formal", link: "", note: "Internship in progress until July 21st to obtain the undergraduate diploma." },
        { institution: "SENA", period: "March 2019 - May 2021", degree: "Human Resources Technician", type: "formal", link: "/docs/Tecnica.pdf" },
        { institution: "CEPLEM", period: "2025", degree: "Applied Artificial Intelligence Course", type: "complementary", link: "/docs/IACeplem.pdf" },
        { institution: "Forjas Bolívar", period: "2024 - 2025", degree: "Web Development Internship", type: "complementary", link: "/docs/FB.pdf" },
        { institution: "MinTIC", period: "2024", degree: "Artificial Intelligence Training", type: "complementary", link: "/docs/MintTIC.pdf" },
        { institution: "FIMLM", period: "2020", degree: "Entrepreneurial Awakening Course", type: "complementary", link: "/docs/DespertarE.pdf" }
      ],
      portfolioCategories: [
        {
          id: "diseno-grafico", title: "Graphic Design", icon: Palette,
          projects: [
            { title: "CIO Branding", mediaType: "image", mediaUrl: "/img/CIO.png", description: "Comprehensive development of branding and corporate visual identity for an emerging real estate project focused on commercial warehouses. Creation of logos, isotypes, color palettes, and a brand manual detailing uses and restrictions.", software: ["Adobe Illustrator", "Canva"] },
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
          id: "animaciones", title: "Animations", icon: Film,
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
          id: "prototipos-unity", title: "Unity Prototypes", icon: Gamepad2,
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
          sharedDescription: "Comprehensive audiovisual production for the rebranding campaign of the Libre Bra brand. The project is articulated in three key pieces: a historical documentary video recounting more than 20 years of commercial trajectory, a general promotional spot for the product catalog, and an instructional video demonstrating the correct use of the products. Post-production included video editing, motion graphics, and custom sound design.",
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
    nav: { home: "Inicio", portfolio: "Portafolio", experience: "Experiencia", education: "Formación" },
    hero: {
      greeting: "Hola, soy",
      portfolioBadge: "Portafolio 2026",
      expertIn: "Experto en:",
      moreAboutMe: "Un poco más de mí"
    },
    buttons: {
      whatsapp: "WhatsApp",
      email: "Email",
      copied: "¡Copiado!",
      linkedin: "LinkedIn",
      instagram: "Instagram",
      backToHome: "Volver al inicio",
      backTo: "Volver a",
      explore: "Explorar",
      viewProjects: "Ver proyectos",
      viewFunctionLetter: "Ver carta de funciones",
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
      designerRole: "Diseñador de experiencias",
      integralProfile: "Perfil Profesional Integral",
      integralDesc: "Un desglose detallado de mis conocimientos técnicos, manejo de software, gestión estratégica y habilidades humanas."
    },
    profileData: {
      profileImage: "/img/Foto.png", 
      name: "Santiago Mejía Sánchez",
      title: "Arquitecto de experiencias digitales",
      contact: { whatsapp: "+57 3157898089", email: "santianchez20@gmail.com", linkedin: "Santiago Mejía Sánchez" },
      about: "Profesional con enfoque en la conexión de la visión de negocio con el usuario final mediante soluciones 360° interactivas. Apasionado por transformar ideas en productos con impacto humano, tecnológico y comercial.",
      moreAboutMe: "Soy un joven activo y servicial. Hago parte de la Fundación Internacional María Luisa de Moreno (FIMLM), donde integro el equipo encargado del proceso creativo y desarrollo de contenido audiovisual para redes sociales, trabajando de forma transversal con todos los equipos de creación desde el planteamiento del contenido y la producción de este, hasta la edición y revisión del material final implementando fuertemente desarrollos con Inteligencia Artificial. Además, me desempeño como profesor del campus virtual gratuito que la fundación brinda a nivel internacional.",
      highlights: [
        "Diseño de experiencias inmersivas (XR, apps, web).",
        "Liderazgo de proyectos con metodologías ágiles y coordinación de grandes equipos.",
        "Desarrollo técnico de diversos productos digitales.",
        "Estrategia de contenido digital: producción multimedia y transmedia."
      ],
      skillsGrouped: [
        {
          title: "Desarrollo Tecnológico e Interactivo", icon: Code, knowledgeLabel: "Conocimientos",
          knowledge: ["Desarrollo web", "UX/UI", "Programación orientada a objetos", "Universos virtuales", "Proyectos XR"],
          toolsLabel: "Herramientas & Software", tools: ["Visual Studio", "Node.js", "Git", "Antigravity", "Unity", "Spatial", "XR Interaction toolkit"]
        },
        {
          title: "Diseño, Audiovisual y Creación 3D", icon: PenTool, knowledgeLabel: "Conocimientos",
          knowledge: ["Desarrollo gráfico", "Producción audiovisual", "Diseño sonoro", "Edición multimedia", "Modelación y animación 3D"],
          toolsLabel: "Herramientas & Software", tools: ["Suite de Adobe", "Suite de Affinity", "Canva", "CapCut", "Bandlab", "AutoDesk Maya"]
        },
        {
          title: "Gestión y Estrategia Empresarial", icon: Briefcase, knowledgeLabel: "Conocimientos",
          knowledge: ["Estratega digital", "Transformación digital", "Modelos de negocios", "Dirigir proyectos", "Design Thinking", "Design Sprint"],
          toolsLabel: "Herramientas & Software", tools: ["Zoho One (Alto manejo)", "Google Workspace", "Gemini (Experto)", "Trello"]
        },
        {
          title: "Otros Conocimientos", icon: Globe, knowledgeLabel: "Habilidades",
          knowledge: ["Liderazgo, empatía y mediación", "Visión analítica y adaptabilidad", "Mentalidad de crecimiento", "Comunicación Asertiva", "Solución de problemas", "Creatividad"],
          toolsLabel: "Idiomas y lenguajes", tools: ["Español (Nativo)", "Inglés (B1 / Oxford)", "Lengua de señas colombiana (Intermedio)"]
        }
      ],
      experience: [
        {
          company: "Fenalco Antioquia", period: "Enero 2026 - Julio 2026", role: "Auxiliar de Servicios Digitales",
          description: "Liderar el proceso integral de transformación digital y adopción estratégica de inteligencia artificial en toda la federación, brindando un soporte transversal a todas las áreas y negocios que la conforman, creando y desarrollando gemas y agentes de inteligencia artificial especializados tanto para cada uno de los distintos roles como para cada área de toda la organización, además de colaborar activamente en el desarrollo de soluciones tecnológicas y operativas internas mediante la suite de Zoho One."
        },
        {
          company: "Bitway Group / ZIU University", period: "Abril 2024 - Noviembre 2025", role: "Líder de Proyectos / Growth Marketing",
          description: "Liderar el desarrollo de proyectos: planeación y gestión de eventos online, consiguiendo leads convertibles; análisis y estrategia de growth marketing para 5 marcas; y dirección de los equipos de trabajo de marketing digital de 3 marcas, logrando subir la calidad audiovisual y el engagement de los videos.",
          actionButton: { text: "Ver carta de funciones", link: "/docs/Bitway.pdf" }
        },
        {
          company: "Freelance", period: "Junio 2022 - Presente", role: "Consultor de Estrategia Digital y Transformación",
          description: "Consultoría, asesoría y evaluación de modelos de negocio para una cartera diversa de clientes en los sectores de Bienes Raíces, Partidos Políticos, Ropa Interior y Creadores de Contenido. Lideré proyectos de transformación digital y estrategia de marca para una firma de Asuntos Regulatorios (registros INVIMA/LATAM), optimizando flujos de trabajo internos y mejorando el posicionamiento mediante proyectos inmersivos."
        },
        {
          company: "Partido MIRA", period: "Junio 2023 - Octubre 2023", role: "Estratega de Campaña Digital",
          description: "Desarrollar y producir la estrategia de campaña territorial de la JAL enfocada en redes sociales, creando contenido de calidad y aumentando sus seguidores."
        }
      ],
      education: [
        { institution: "Universidad EAFIT", period: "Julio 2021 - Presente", degree: "Diseño Interactivo (9 semestres)", type: "formal", link: "", note: "Prácticas en curso hasta el 21 de julio para la obtención del diploma de pregrado." },
        { institution: "SENA", period: "Marzo 2019 - Mayo 2021", degree: "Técnico en Recursos Humanos", type: "formal", link: "/docs/Tecnica.pdf" },
        { institution: "CEPLEM", period: "2025", degree: "Curso de Inteligencia Artificial Aplicada", type: "complementary", link: "/docs/IACeplem.pdf" },
        { institution: "Forjas Bolívar", period: "2024 - 2025", degree: "Pasantías de Desarrollo Web", type: "complementary", link: "/docs/FB.pdf" },
        { institution: "MinTIC", period: "2024", degree: "Formación en Inteligencia Artificial", type: "complementary", link: "/docs/MintTIC.pdf" },
        { institution: "FIMLM", period: "2020", degree: "Curso de Despertar Emprendedor", type: "complementary", link: "/docs/DespertarE.pdf" }
      ],
      portfolioCategories: [
        {
          id: "diseno-grafico", title: "Diseño gráfico", icon: Palette,
          projects: [
            { title: "Branding CIO", mediaType: "image", mediaUrl: "/img/CIO.png", description: "Desarrollo integral de branding e identidad visual corporativa para un proyecto inmobiliario emergente centrado en bodegas comerciales. Creación de logotipos, isotipos, paleta cromática y manual de marca detallando usos y restricciones.", software: ["Adobe Illustrator", "Canva"] },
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
          id: "animaciones", title: "Animaciones", icon: Film,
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
          id: "prototipos-unity", title: "Prototipos Unity", icon: Gamepad2,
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
          sharedDescription: "Producción audiovisual integral para la campaña de rebranding de la marca Libre Bra. El proyecto se articula en tres piezas clave: un video histórico documental que relata más de 20 años de trayectoria comercial, un spot publicitario general del catálogo de productos, y un video instructivo específico detallando el uso correcto de los productos. La postproducción incluyó edición de video, motion graphics y diseño sonoro a medida.",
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
                 <span className="text-[10px] font-inter text-gray-500 uppercase tracking-widest text-center px-4">Espacio para Fotografía</span>
                 <span className="text-[9px] font-inter text-gray-600 mt-1">861 x 983 px</span>
               </div>
             )}
          </div>

          {/* Botones de contacto proporcionales y compactos */}
          <div className="grid grid-cols-4 gap-2 w-full font-inter font-medium">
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
            <a href="https://www.instagram.com/smejias02?igsh=MTZjZTh5ZDJ4aGhjbg==" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-1.5 py-3 px-1 rounded-xl bg-white/5 hover:bg-indigo-500/10 border border-white/10 hover:border-indigo-500/50 text-white transition-all group shadow-lg hover:shadow-indigo-500/20 text-center">
              <InstagramIcon className="w-5 h-5 group-hover:text-indigo-400 transition-colors" />
              <span className="text-[8px] sm:text-[10px] uppercase tracking-wider w-full truncate px-1">{t.buttons.instagram}</span>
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
          subtitle={t.nav.home === "Home" ? "XR, Web & Design Projects" : "Proyectos XR, Web & Diseño"}
          icon={MonitorPlay}
          color="from-cyan-500/20 to-blue-500/20"
          borderColor="hover:border-cyan-400/50"
          textColor="text-cyan-400"
          onClick={() => setView('portfolio')}
        />
        <NavCard 
          title={t.nav.experience} 
          subtitle={t.nav.home === "Home" ? "Trajectory and achievements" : "Trayectoria y logros"}
          icon={Briefcase}
          color="from-indigo-500/20 to-purple-500/20"
          borderColor="hover:border-indigo-400/50"
          textColor="text-indigo-400"
          onClick={() => setView('experience')}
        />
        <NavCard 
          title={t.nav.education} 
          subtitle={t.nav.home === "Home" ? "Education and certifications" : "Educación y certificaciones"}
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
                    <div className="h-[14.5rem] lg:h-[16rem] xl:h-[14.5rem] shrink-0 flex flex-col">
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

          <div className={`md:w-1/2 ${idx % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:ml-auto'}`}>
            <div className="bg-slate-900/40 border border-white/5 p-8 rounded-3xl backdrop-blur-sm hover:border-indigo-500/40 transition-all duration-300 group-hover:bg-slate-800/60 group-hover:-translate-y-1 shadow-lg">
              <div className={`flex items-center gap-2 mb-3 ${idx % 2 === 0 ? 'md:justify-end' : 'justify-start'}`}>
                <Calendar className="w-4 h-4 text-indigo-400" />
                <span className="text-indigo-400 font-montserrat font-bold text-sm tracking-widest uppercase">{exp.period}</span>
              </div>
              <h3 className="text-2xl font-montserrat font-extrabold text-white mb-2">{exp.role}</h3>
              <div className={`flex items-center gap-2 mb-6 ${idx % 2 === 0 ? 'md:justify-end' : 'justify-start'}`}>
                <MapPin className="w-4 h-4 text-gray-500" />
                <h4 className="text-md font-medium text-gray-400 uppercase tracking-wide">{exp.company}</h4>
              </div>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base border-t border-white/10 pt-4">
                {exp.description}
              </p>
              
              {exp.actionButton && (
                <div className={`flex ${idx % 2 === 0 ? 'md:justify-end' : 'justify-start'}`}>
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
                <h4 className="text-xl font-montserrat font-bold text-white group-hover:text-teal-300 transition-colors">{edu.degree}</h4>
                <span className="inline-block px-3 py-1 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-bold tracking-widest uppercase whitespace-nowrap">
                  {edu.period}
                </span>
              </div>
              <p className="text-gray-400 flex items-center gap-2 mb-6"><MapPin className="w-4 h-4"/>{edu.institution}</p>
              
              {/* LÓGICA DE BADGE vs BOTÓN (Caso Diploma EAFIT) */}
              {edu.link ? (
                <button onClick={() => onOpenPdf(edu.link, `Diploma - ${edu.degree}`)} className="inline-flex items-center gap-2 text-xs font-montserrat font-bold text-teal-400 hover:text-teal-300 hover:bg-teal-500/10 transition-colors uppercase tracking-widest border border-teal-500/30 hover:border-teal-400 px-4 py-2.5 rounded-lg w-fit mt-auto">
                  {t.buttons.viewDiploma} <ExternalLink className="w-3 h-3" />
                </button>
              ) : (
                <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-montserrat font-bold text-gray-400 bg-white/5 px-4 py-2.5 rounded-lg w-fit mt-auto border border-white/10">
                  {edu.note}
                </span>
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
              <span className="text-gray-500 text-xs font-montserrat font-bold mt-5 block tracking-widest uppercase mb-5">{edu.period}</span>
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
              <div className="mt-auto inline-flex items-center gap-2 text-xs font-montserrat font-extrabold uppercase tracking-widest text-gray-500 group-hover:text-cyan-400 transition-colors">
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
                <div className="mt-auto inline-flex items-center gap-2 text-xs font-montserrat font-extrabold uppercase tracking-widest text-gray-500 group-hover:text-cyan-400 transition-colors">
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {category.projects.map((project, idx) => (
            <div key={idx} className="bg-slate-900/40 border border-white/5 rounded-3xl overflow-hidden flex flex-col hover:border-cyan-500/30 transition-all shadow-lg group">
              <div className="w-full aspect-video bg-slate-950 relative border-b border-white/5 flex items-center justify-center overflow-hidden group/media">
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10 opacity-80 pointer-events-none" />
                 
                 {!project.mediaUrl ? (
                   <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 z-0">
                     <Box className="w-12 h-12 text-cyan-500/20 group-hover:scale-110 transition-transform duration-500 mb-3" />
                     <span className="text-[10px] font-inter text-gray-500 uppercase tracking-widest">{t.ui.pendingMaterial}</span>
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
                   <span className="text-[10px] text-gray-500 font-montserrat font-extrabold uppercase tracking-widest w-full mb-1">{t.ui.softwareUsed}</span>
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
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-white/10 rounded-3xl bg-white/5 mt-10">
          <Icon className="w-16 h-16 text-cyan-500/30 mb-6" />
          <h3 className="text-2xl font-montserrat font-bold text-white mb-3">{t.ui.emptySection}</h3>
        </div>
      )}
    </div>
  );
};

const SubcategoryDetailView = ({ setView, subcategoryId, t }) => {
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
                        <span className="text-[9px] font-inter text-gray-500 uppercase tracking-widest text-center px-2">{t.ui.pendingMaterial}</span>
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
               <span className="text-[10px] text-gray-500 font-montserrat font-extrabold uppercase tracking-widest w-full mb-1">{t.ui.softwareCampaign}</span>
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
                       <span className="text-[10px] font-inter text-gray-500 uppercase tracking-widest">{t.ui.pendingMaterial}</span>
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
                     <span className="text-[10px] text-gray-500 font-montserrat font-extrabold uppercase tracking-widest w-full mb-1">{t.ui.softwareUsed}</span>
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
  const [language, setLanguage] = useState('en'); // Estado de idioma, por defecto Inglés
  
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

      <footer className="relative z-20 border-t border-white/5 bg-slate-950 py-10 text-center text-gray-500 text-xs font-montserrat tracking-widest uppercase">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 gap-6">
          <p>{t.ui.footerText}</p>
          
          <div className="flex items-center gap-6">
            <a href={`https://wa.me/${t.profileData.contact.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-gray-500 hover:text-cyan-400 hover:scale-110 transition-all duration-300">
              <WhatsAppIcon className="w-5 h-5" />
            </a>
            <button onClick={handleCopyEmail} aria-label={t.buttons.email} className="text-gray-500 hover:text-cyan-400 hover:scale-110 transition-all duration-300">
              <Mail className="w-5 h-5" />
            </button>
            <a href="https://www.linkedin.com/in/santiago-mejía-sánchez-0a63162bb" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-500 hover:text-cyan-400 hover:scale-110 transition-all duration-300">
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/smejias02?igsh=MTZjZTh5ZDJ4aGhjbg==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-500 hover:text-cyan-400 hover:scale-110 transition-all duration-300">
              <InstagramIcon className="w-5 h-5" />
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