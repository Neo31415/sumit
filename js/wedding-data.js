/**
 * CENTRAL WEDDING CONFIGURATION
 *
 * Edit this file only to change the invitation's names, dates, events,
 * locations, media, family details, RSVP details or social-sharing text.
 * No knowledge of HTML, CSS or animation code is required.
 */
export const weddingData = {
  couple: {
    brideName: "Nikita",
    groomName: "Sumit",
    coupleShort: "Sumit weds Nikita",
    monogram: "S & N",
    bridePhoto: "assets/images/image1.jpg",
    bridePhotoAlt: "Nikita and Sumit",
    eventPhotos: []
  },

  hosts: {
    blessingsLine: "With the blessings of our parents and family",
    invitationNote: "Cordially invite you",
    ganeshBlessing: "With the blessings of Lord Ganesha",
    welcomeMessage: "May Lord Ganesha, radiant as a million suns, remove every obstacle and bless all that we do.",
    openingTagline: "Auspicious beginnings, joyful celebrations",
    warmWelcome: "We warmly invite you to celebrate this special occasion with us.",
    venueWelcome: "Your presence will make this celebration even more special. We look forward to welcoming you.",
    entranceKicker: "Wedding Celebration",
    entranceTitle: "",
    entranceAction: "Enter the Celebration"
  },

  family: {
    heading: "Mehendi · Haldi · Wedding",
    groom: {
      label: "GROOM'S FAMILY",
      parents: "Late Shri Pramod Aggarwal & Smt. Rajni Aggarwal",
      address: "Flat 203, Ashiyana Homes, IGNOU Rd, Freedom Fighters Enclave, Neb Sarai, Sainik Farm, New Delhi, Delhi 110068"
    },
    bride: {
      label: "BRIDE'S FAMILY",
      parents: "Late Shri Gulshan Kumar Tuli and Smt. Preeti Tuli",
      address: "G-70, 2nd floor Vikaspuri, Delhi - 110018"
    }
  },

  event: {
    titleHindi: "Wedding Invitation",
    dateDisplay: "20 February 2027, Saturday",
    dateISO: "2027-02-20T19:00:00+05:30",
    cityLine: "New Delhi",
    calendarLabel: "The Wedding Day"
  },

  venue: {
    name: "Kangana Grand Banquet",
    address: "Opposite Metro Pillar 695, Near Uttam Nagar West Metro Station, Delhi – 110059",
    mapQuery: "Kangana Grand Banquet, Opposite Metro Pillar 695, Uttam Nagar West, New Delhi",
    mapLink: "https://maps.app.goo.gl/bRyBuKApFEE5hXqc8",
    mapEmbedUrl: "",
    parkingNote: "Valet parking available at venue"
  },

  schedule: {
    events: [
      {
        title: "Haldi Ceremony",
        // titleEnglish = venue name shown under the ceremony title.
        titleEnglish: "Residence",
        // address = optional line shown below the venue name (leave "" to hide it).
        address: "",
        dateDisplay: "19 February 2027, Friday",
        dateISO: "2027-02-19T11:00:00+05:30",
        timeDisplay: "11:00 AM",
        mapLink: "https://maps.app.goo.gl/asoWzb7JmiHFwL8NA",
        photo: ""
      },
      {
        title: "Mehendi Ceremony",
        titleEnglish: "Residence",
        address: "",
        dateDisplay: "19 February 2027, Friday",
        dateISO: "2027-02-19T18:00:00+05:30",
        timeDisplay: "6:00 PM",
        mapLink: "https://maps.app.goo.gl/asoWzb7JmiHFwL8NA",
        photo: ""
      },
      {
        title: "Wedding Ceremony",
        titleEnglish: "Kangana Grand Banquet",
        address: "Opposite Metro Pillar 695, Near Uttam Nagar West Metro Station, Delhi – 110059",
        dateDisplay: "20 February 2027, Saturday",
        dateISO: "2027-02-20T19:00:00+05:30",
        timeDisplay: "7:00 PM",
        mapLink: "https://maps.app.goo.gl/bRyBuKApFEE5hXqc8",
        photo: ""
      }
    ]
  },

  media: {
    introImage: "assets/images/image1.jpg",
    heroVideoDesktop: "assets/videos/desktop_arti.webm",
    heroVideoMobile: "assets/videos/mobile_arti.webm",
    palaceOpeningVideo: "assets/videos/palace-opening.mp4",
    palacePoster: "assets/images/palace-poster.jpg",
    bgMusicPrimary: "assets/audio/ganesh_mantra.mp3",
    bgMusicSecondary: "assets/audio/wedding_song.mp3",
    ogImage: "assets/images/og-image.png"
  },

  rsvp: {
    buttonText: "Confirm Attendance",
    message: "We are happy to confirm our attendance.",
    contactName: "",
    contactPhone: "",
    contactEmail: "",
    shareTitle: "Wedding RSVP"
  },

  footer: {
    line: "Your gracious presence will be our greatest blessing"
  },

  social: {
    siteName: "Wedding Invitation",
    title: "Wedding Invitation | Sumit & Nikita",
    description: "20 February 2027 • New Delhi — You are warmly invited to celebrate with us.",
    url: "https://neo31415.github.io/sumit/",
    locale: "en_IN",
    imageAlt: "Wedding invitation for Sumit and Nikita",
    imageWidth: "1200",
    imageHeight: "630"
  }
};
