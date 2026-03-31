export type Job = {
  id: string; // string or number, depending on backend, let's use string
  title: string;
  department: string;
  description: string;
  location: string;
  type: string;
  salary: string;
  postedTime: string;
  aiInsight?: string;
  btnVariant: "primary" | "tertiary";
  details: {
    missionHighlight: string;
    responsibilities: string[];
    technicalCore: string;
    designLiteracy: string;
    benefits: {
      category: string;
      value: string;
    }[];
  };
};

export const JOBS: Job[] = [
  {
    id: "1",
    title: "Senior Neural Architect",
    department: "Design & Engineering",
    description:
      "Leading the development of large-scale generative models for architectural visualization. Requires 7+ years of deep learning experience.",
    location: "Berlin / Remote",
    type: "Full-time Contract",
    salary: "$140k - $190k USD",
    postedTime: "2h ago",
    aiInsight: "High Match",
    btnVariant: "tertiary",
    details: {
      missionHighlight:
        "As a Senior Neural Architect at ATELIER, you will bridge the gap between high-fidelity visual systems and generative AI logic. Your mission is to curate intelligence-driven interfaces that feel invisible yet indispensable.",
      responsibilities: [
        "Lead the architectural design of neural-response patterns for premium recruitment dashboards.",
        "Collaborate with data curators to define semantic relationship models for talent dossiers.",
        "Optimize the performance of LLM-integrated components within the 'Glass & Gradient' design system.",
      ],
      technicalCore:
        "Expertise in Python, PyTorch, and Next.js. Deep understanding of vector databases and latent space mapping.",
      designLiteracy:
        "Strong appreciation for minimalist UI, editorial layouts, and the 'no-line' rule of hierarchy.",
      benefits: [
        { category: "Wellness", value: "Fully Remote Work" },
        { category: "Equity", value: "Stock Option Package" },
        { category: "Growth", value: "Annual Education Fund" },
      ],
    },
  },
  {
    id: "2",
    title: "Lead Product Strategist",
    department: "Product",
    description:
      "Shape the future of intelligent workspace tools. You will bridge the gap between human intuition and machine capability.",
    location: "New York, NY",
    type: "Full-time",
    salary: "$140k - $190k",
    postedTime: "1d ago",
    btnVariant: "primary",
    details: {
      missionHighlight:
        "Lead product vision through the lens of human-centered AI, making highly technical abstractions feel seamlessly magical to everyday users.",
      responsibilities: [
        "Architect end-to-end user journeys for the AI Interviewer platform.",
        "Synchronize go-to-market strategies with engineering velocity.",
        "Define metrics that marry engagement with ethical AI standards.",
      ],
      technicalCore:
        "Strong background in SaaS product management. Familiarity with LLM evaluation frameworks.",
      designLiteracy:
        "Ability to work closely with visual designers to execute glassmorphic components flawlessly.",
      benefits: [
        { category: "Healthcare", value: "100% Premium Covered" },
        { category: "Flexibility", value: "Async-First Environment" },
      ],
    },
  },
  {
    id: "3",
    title: "Principal Data Curator",
    department: "Data & Ethics",
    description:
      "Define the data ethics and sourcing strategy for our core intelligence platform. High emphasis on privacy-first architecture.",
    location: "Remote",
    type: "Contract",
    salary: "$220k+",
    postedTime: "3d ago",
    aiInsight: "Top 1% Match",
    btnVariant: "tertiary",
    details: {
      missionHighlight:
        "Ensure the structural integrity, diversity, and privacy of the datasets powering the ATELIER engine.",
      responsibilities: [
        "Audit training data for unconscious bias in voice-AI screening.",
        "Develop compliance frameworks for global data regulations.",
        "Build secure data ingestion pipelines.",
      ],
      technicalCore:
        "SQL, Deep technical knowledge in data masking, GDPR compliance, and NLP datasets.",
      designLiteracy:
        "Understand how AI output aesthetics affect human perception of intelligence.",
      benefits: [
        { category: "Wellness", value: "Fully Remote Work" },
        { category: "Growth", value: "Conference Sponsorship" },
      ],
    },
  },
];

export async function getJobById(id: string): Promise<Job | undefined> {
  // Simulating a backend call that might be async later
  return JOBS.find((job) => job.id === id);
}
