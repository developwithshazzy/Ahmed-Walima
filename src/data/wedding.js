/**
 * Walima Configuration & Invitation Data
 * Groom's Family Edition (Ahmed & Areeba)
 */

export const weddingData = {
  // Couple Details (Groom's family hosting, Groom first)
  groom: {
    firstName: "Ahmed",
    fullName: "Ahmed Zafar",
    title: "Groom",
    parents: "Mr & Mrs. Dr Zafar Iqbal",
  },
  bride: {
    firstName: "Areeba",
    fullName: "Areeba Javed",
    title: "Bride",
    parents: "Mr. & Mrs. Javed Iqbal",
  },

  // Parents announcement line (Groom's parents hosting)
  parentsAnnouncement: "Mr & Mrs. Dr Zafar Iqbal",
  invitationLead:
    "TOGETHER WITH THEIR FAMILIES, CORDIALLY INVITE YOU TO SHARE IN THE JOY OF THE WALIMA CELEBRATION OF THEIR BELOVED CHILDREN",

  // Islamic Blessings & Quranic Verses
  bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  quranVerseRum: {
    translation:
      "“And among His signs is that He created for you mates from among yourselves that you may find tranquility in them; and He placed between you affection and mercy.”",
    reference: "SURAH AR-RUM (30:21)",
  },
  invitationMessage:
    "Dear Friends and Family, join us for an evening of love, laughter, duas and unforgettable memories as we celebrate the Walima of our beloved son.",

  // Date and Time
  eventDate: {
    day: "25",
    month: "December",
    year: "2026",
    dayOfWeek: "Friday",
    formatted: "Friday, December 25, 2026",
    hijriDate: "16 Rajab 1448 AH",
    hijriMonth: "Rajab",
    countdownTarget: "2026-12-25T18:45:00+05:00",
  },

  // Date Banner Data
  scratchCard: {
    instruction: "Mark your calendar for our special day",
    revealedMessage: "Save the Date! ✨",
    dateTag: "25 • 12 • 2026",
  },

  // Venue Details
  venue: {
    name: "Haji Latif Marriage Hall",
    hall: "Haji Latif Marriage Hall",
    address: "Shershah",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Haji+Latif+Marriage+Hall+Shershah",
    note: "Valet parking available at the marriage hall entrance.",
  },

  // Contacts for Queries & RSVP
  contacts: [
    {
      name: "Dr. Zafar Iqbal",
      phone: "0301-2949736",
      tel: "tel:03012949736",
    },
    {
      name: "Ahmed Zafar",
      phone: "0312-4773155",
      tel: "tel:03124773155",
    },
  ],

  // Walima Timeline Events
  timeline: [
    {
      time: "6:45 PM",
      title: "Welcome & Guest Arrival",
      icon: "gate",
    },
    {
      time: "7:15 PM",
      title: "Couple's Grand Entrance",
      icon: "car",
    },
    {
      time: "7:30 PM",
      title: "Walima Ceremony & Duas",
      icon: "ring",
    },
    {
      time: "8:00 PM",
      title: "Royal Walima Dinner",
      icon: "dinner",
    },
    {
      time: "9:45 PM",
      title: "Farewell & Blessings",
      icon: "moon",
    },
  ],
};

export default weddingData;
