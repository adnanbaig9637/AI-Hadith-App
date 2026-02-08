export type Scholar = {
    id: number;
    name: string;
    qualification: string;
    expertise: string[];
    languages: string[];
    avatarId: string;
};

export const scholars: Scholar[] = [
    {
      id: 1,
      name: "Dr. Aisha Al-Farsi",
      qualification: "PhD in Hadith Sciences, Al-Azhar University",
      expertise: ["Hadith Criticism (Jarh wa Ta'deel)", "Fiqh of Worship", "Women in Islam"],
      languages: ["Arabic", "English"],
      avatarId: "scholar-avatar-1",
    },
    {
      id: 2,
      name: "Sheikh Yusuf Al-Masri",
      qualification: "MA in Islamic Theology, University of Madinah",
      expertise: ["Aqeedah (Theology)", "Tafsir al-Qur'an", "Comparative Religion"],
      languages: ["Arabic", "English", "French"],
      avatarId: "scholar-avatar-2",
    },
    {
      id: 3,
      name: "Dr. Fatima Al-Andalusi",
      qualification: "PhD in Islamic History, Zaytuna College",
      expertise: ["Seerah (Prophetic Biography)", "Islamic Civilization", "Fiqh of Family"],
      languages: ["Arabic", "English", "Spanish"],
      avatarId: "scholar-avatar-3",
    },
    {
      id: 4,
      name: "Imam Zayd Al-Shami",
      qualification: "Ijazah in the Ten Qira'at",
      expertise: ["Fiqh of Transactions", "Principles of Fiqh (Usul al-Fiqh)", "Tazkiyah (Purification of the Soul)"],
      languages: ["Arabic", "English"],
      avatarId: "scholar-avatar-4",
    },
];
