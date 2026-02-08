export type Topic = {
    id: string;
    icon: string;
    title: string;
    arabicTitle: string;
    hadithCount: number;
    subtopics: string[];
};

export const topics: Topic[] = [
    {
      id: "1",
      icon: "Heart",
      title: "Iman & Belief",
      arabicTitle: "الإيمان والعقيدة",
      hadithCount: 150,
      subtopics: ["Pillars of Iman", "Oneness of God", "Angels", "Divine Books", "Prophets"],
    },
    {
      id: "2",
      icon: "Moon",
      title: "Worship & Prayer",
      arabicTitle: "العبادات والصلاة",
      hadithCount: 250,
      subtopics: ["Purification (Taharah)", "Prayer (Salah)", "Sunnah Prayers", "Congregational Prayer"],
    },
    {
      id: "3",
      icon: "Sunrise",
      title: "Fasting & Ramadan",
      arabicTitle: "الصوم ورمضان",
      hadithCount: 80,
      subtopics: ["Virtues of Ramadan", "Night of Qadr", "Voluntary Fasts", "Things that break the fast"],
    },
    {
      id: "4",
      icon: "Handshake",
      title: "Charity & Zakat",
      arabicTitle: "الزكاة والصدقة",
      hadithCount: 120,
      subtopics: ["Obligatory Charity (Zakat)", "Voluntary Charity (Sadaqah)", "Giving to Relatives"],
    },
    {
      id: "5",
      icon: "Mountain",
      title: "Hajj & Umrah",
      arabicTitle: "الحج والعمرة",
      hadithCount: 100,
      subtopics: ["Ihram", "Tawaf", "Sa'i", "Day of Arafah"],
    },
    {
      id: "6",
      icon: "Smile",
      title: "Character & Ethics",
      arabicTitle: "الأخلاق والآداب",
      hadithCount: 300,
      subtopics: ["Honesty", "Patience", "Humility", "Controlling Anger", "Kindness"],
    },
    {
      id: "7",
      icon: "Users",
      title: "Family & Relationships",
      arabicTitle: "الأسرة والعلاقات",
      hadithCount: 180,
      subtopics: ["Rights of Parents", "Marriage", "Raising Children", "Ties of Kinship"],
    },
    {
      id: "8",
      icon: "Briefcase",
      title: "Business & Finance",
      arabicTitle: "المعاملات والتجارة",
      hadithCount: 90,
      subtopics: ["Lawful Earnings", "Prohibition of Riba (Interest)", "Contracts", "Trustworthiness"],
    },
    {
      id: "9",
      icon: "BookOpen",
      title: "Knowledge & Learning",
      arabicTitle: "العلم والتعلم",
      hadithCount: 70,
      subtopics: ["Virtues of Seeking Knowledge", "Teaching Others", "Etiquettes of a Student"],
    },
    {
      id: "10",
      icon: "Sparkles",
      title: "Du'a & Dhikr",
      arabicTitle: "الدعاء والذكر",
      hadithCount: 220,
      subtopics: ["Supplications from Qur'an & Sunnah", "Remembrance of Allah", "Times of Acceptance"],
    },
    {
      id: "11",
      icon: "User",
      title: "Biography of Prophet",
      arabicTitle: "السيرة النبوية",
      hadithCount: 400,
      subtopics: ["His Birth and Childhood", "The Makkan Period", "The Madinan Period", "His Miracles"],
    },
    {
      id: "12",
      icon: "Scale",
      title: "Social Interactions",
      arabicTitle: "التفاعلات الاجتماعية",
      hadithCount: 160,
      subtopics: ["Rights of a Neighbor", "Visiting the Sick", "Brotherhood", "Enjoining Good"],
    }
  ];
  