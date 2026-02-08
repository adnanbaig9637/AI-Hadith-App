export type StudyPlan = {
    id: number;
    title: string;
    completedModules: number;
    totalModules: number;
};
  
export const user = {
    id: 1,
    name: "Abdullah Ibn Ali",
    email: "abdullah.i.ali@example.com",
    avatarId: "user-avatar",
    savedHadiths: ["bukhari-1", "tirmidhi-197"],
    learningProgress: {
      topicsExplored: 5,
      hadithsRead: 25,
    },
    recentActivity: [
      { action: "Saved Hadith: Bukhari 1", timestamp: "2 days ago" },
      { action: "Completed topic: Character & Ethics", timestamp: "3 days ago" },
      { action: "Searched for 'kindness to parents'", timestamp: "5 days ago" },
    ],
    recommendations: ["muslim-25", "bukhari-6011"],
    studyPlans: [
      { id: 1, title: "40 Hadith an-Nawawi", completedModules: 25, totalModules: 42 },
      { id: 2, title: "Fiqh of Fasting Essentials", completedModules: 3, totalModules: 7 },
    ] as StudyPlan[],
};
