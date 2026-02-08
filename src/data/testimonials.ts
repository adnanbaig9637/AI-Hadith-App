export type Testimonial = {
    name: string;
    role: string;
    avatarId: string;
    quote: string;
};

export const testimonials: Testimonial[] = [
    {
      name: "Ahmed K.",
      role: "Student of Knowledge",
      avatarId: "testimonial-avatar-1",
      quote: "AI Hadiths has revolutionized my studies. The ability to instantly see the chain of narration and scholar commentaries is invaluable.",
    },
    {
      name: "Maryam I.",
      role: "Researcher",
      avatarId: "testimonial-avatar-2",
      quote: "As a researcher, accuracy is everything. This platform's commitment to verified sources and transparent data gives me confidence in my work.",
    },
    {
      name: "Hassan J.",
      role: "New Muslim",
      avatarId: "testimonial-avatar-3",
      quote: "The 'Topics' feature has been a guiding light. It helps me find relevant teachings for my daily life in a way that isn't overwhelming.",
    },
];
