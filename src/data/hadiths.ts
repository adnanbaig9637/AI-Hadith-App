export type Hadith = {
  id: string;
  topicId: string;
  arabicText: string;
  transliteration: string;
  translation: string;
  source: string;
  reference: string;
  authenticity: 'Sahih' | 'Hasan' | 'Da\'if';
  chainOfNarration: string[];
  scholarComments: { scholar: string; comment: string }[];
  relatedHadiths: string[];
  summary: {
      answer: string;
      relevance: number;
  };
};

export const hadiths: Hadith[] = [
  {
    id: "bukhari-1",
    topicId: "1",
    arabicText: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
    transliteration: "Innama al-a'malu bi'l-niyyat, wa innama li-kulli imri'in ma nawa.",
    translation: "Actions are but by intentions, and every man shall have but that which he intended.",
    source: "Sahih al-Bukhari",
    reference: "Book 1, Hadith 1",
    authenticity: "Sahih",
    chainOfNarration: ["Umar ibn al-Khattab", "Alqamah ibn Waqqas", "Muhammad ibn Ibrahim", "Yahya ibn Sa'id", "Sufyan al-Thawri", "Imam al-Bukhari"],
    scholarComments: [
        { scholar: "Ibn Hajar al-Asqalani", comment: "This hadith is one of the pillars of the religion, establishing the importance of intention in all deeds." },
        { scholar: "Imam an-Nawawi", comment: "One-third of Islam revolves around this hadith." }
    ],
    relatedHadiths: ["muslim-1907"],
    summary: {
        answer: "This foundational hadith emphasizes that the value and acceptance of any action depend entirely on the intention behind it. A person is rewarded based on what they intended to achieve with their action.",
        relevance: 98.5
    }
  },
  {
    id: "muslim-25",
    topicId: "6",
    arabicText: "الطُّهُورُ شَطْرُ الإِيمَانِ",
    transliteration: "At-tuhuru shatr al-iman.",
    translation: "Purity is half of faith.",
    source: "Sahih Muslim",
    reference: "Book 2, Hadith 1",
    authenticity: "Sahih",
    chainOfNarration: ["Abu Malik al-Ash'ari", "Various Tabi'un", "Imam Muslim"],
    scholarComments: [
        { scholar: "Imam an-Nawawi", comment: "This indicates the great reward of purification, and that 'faith' here can mean prayer, or faith in its entirety, with purification being a prerequisite for its most visible sign." }
    ],
    relatedHadiths: ["bukhari-1"],
    summary: {
        answer: "This concise but profound hadith states that physical and spiritual purity constitutes half of a believer's faith, highlighting the immense importance of cleanliness in Islam.",
        relevance: 99.0
    }
  },
  {
    id: "tirmidhi-197",
    topicId: "7",
    arabicText: "خَيْرُكُمْ خَيْرُكُمْ لأَهْلِهِ وَأَنَا خَيْرُكُمْ لأَهْلِي",
    transliteration: "Khayrukum khayrukum li-ahlihi, wa ana khayrukum li-ahli.",
    translation: "The best of you are the best to their families, and I am the best of you to my family.",
    source: "Jami` at-Tirmidhi",
    reference: "Book of Virtues, Hadith 197",
    authenticity: "Hasan",
    chainOfNarration: ["Aisha", "Urwah ibn al-Zubayr", "Hisham ibn Urwah", "Sufyan ibn Uyaynah", "Imam at-Tirmidhi"],
    scholarComments: [
        { scholar: "Al-Mubarakpuri", comment: "This hadith sets the standard for good character, showing that true virtue begins at home with one's own family." }
    ],
    relatedHadiths: [],
    summary: {
        answer: "The Prophet Muhammad (peace be upon him) teaches that the true measure of a person's goodness is reflected in their treatment of their own family, setting himself as the prime example.",
        relevance: 97.8
    }
  },
  {
    id: "bukhari-6011",
    topicId: "6",
    arabicText: "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ",
    transliteration: "Laysa al-shadeedu bi'l-sura'ah, innama al-shadeedu allathee yamliku nafsahu 'inda al-ghadab.",
    translation: "The strong man is not the one who can wrestle, but the strong man is the one who controls himself at the time of anger.",
    source: "Sahih al-Bukhari",
    reference: "Book 78, Hadith 40",
    authenticity: "Sahih",
    chainOfNarration: ["Abu Huraira", "Sa'id ibn al-Musayyab", "Al-Zuhri", "Malik ibn Anas", "Imam al-Bukhari"],
    scholarComments: [
      { scholar: "Ibn Battal", comment: "This is a great principle in self-discipline and a clear indication that striving against one's own soul is more difficult and virtuous than striving against others." }
    ],
    relatedHadiths: [],
    summary: {
      answer: "This hadith redefines strength, moving it from a physical concept (wrestling) to a spiritual and psychological one: the ability to control one's anger.",
      relevance: 99.2
    }
  },
  {
    id: "muslim-1907",
    topicId: "1",
    arabicText: "إِنَّ اللهَ لاَ يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ",
    transliteration: "Inna Allaha la yanthuru ila suwarikum wa amwalikum, walakin yanthuru ila qulubikum wa a'malikum.",
    translation: "Verily, Allah does not look at your appearance or your wealth, but He looks at your hearts and your deeds.",
    source: "Sahih Muslim",
    reference: "Book 32, Hadith 6221",
    authenticity: "Sahih",
    chainOfNarration: ["Abu Huraira", "Different narrators", "Imam Muslim"],
    scholarComments: [
      { scholar: "Imam an-Nawawi", comment: "This emphasizes that the core of righteousness lies in the sincerity of the heart and the piety of one's actions, not in outward appearances or worldly status." }
    ],
    relatedHadiths: ["bukhari-1"],
    summary: {
      answer: "This hadith clarifies that in the sight of God, a person's worth is not determined by their physical appearance or material wealth, but by the state of their heart and the righteousness of their actions.",
      relevance: 98.8
    }
  }
];
