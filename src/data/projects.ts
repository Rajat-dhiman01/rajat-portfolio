export const projects = [
  {
    id: 4,
    name: "PET image denoising",
    tagline: "Final-year ECE project",
    description:
      "The first pass uses anisotropic diffusion to smooth the image while preserving edges. A neural network then works on the noise that remains.",
    githubUrl: "https://github.com/Rajat-dhiman01/tnxq1209-PDE_based_denoising_with_DnCNN_enhancement",
    tags: ["Image processing", "PDEs", "DnCNN"],
    category: "ECE",
  },
  {
    id: 1,
    name: "NotesMind",
    tagline: "Document search",
    description:
      "I built NotesMind to answer questions about a PDF. It looks for both the words you used and passages with a similar meaning, then ranks them before drafting an answer.",
    liveUrl: "https://notesmind.pro",
    githubUrl: "https://github.com/Rajat-dhiman01/notesmind",
    tags: ["FastAPI", "FAISS", "Groq", "React", "BM25", "JWT"],
    category: "AI / RAG",
    statusUrl: "notesmind.pro",
  },
  {
    id: 2,
    name: "Yatri Baba",
    tagline: "Taxi bookings in Uttarakhand",
    description:
      "I built a booking site for a travel business serving Rishikesh and Haridwar. Passengers can check a fare before booking, and the team sees new requests as they come in.",
    liveUrl: "https://www.yatribaba.com",
    githubUrl: "https://github.com/Rajat-dhiman01/yatribaba",
    tags: ["React", "Firebase", "OpenAI", "Vercel", "EmailJS", "PWA"],
    category: "Full-Stack",
    statusUrl: "yatribaba.com",
  },
  {
    id: 3,
    name: "Abhinav Dhiman",
    tagline: "Artist portfolio",
    description:
      "For a singer, a clip from a live show says more than a bio. I put Abhinav’s performances and photos alongside a way for event organizers to ask about bookings.",
    tags: ["React", "Vite", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP"],
    category: "Full-Stack",
    liveUrl: "https://abhinav-portfolio-snowy.vercel.app/",
    githubUrl: "https://github.com/Rajat-dhiman01/Abhinav_portfolio",
    statusUrl: "abhinav-portfolio-snowy.vercel.app",
  },
];
