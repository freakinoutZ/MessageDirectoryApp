export type Message = {
  id: string;
  text: string;
  time: string;
  fromMe: boolean;
};

export type Contact = {
  id: string;
  name: string;
  role: string;
  avatarEmoji: string;
  messages: Message[];
};

export type ContactGroup = {
  id: string;
  title: string;
  icon: string;
  color: string;
  description: string;
  contacts: Contact[];
};

export const initialContactGroups: ContactGroup[] = [
  {
    id: "home",
    title: "Home",
    icon: "🏠",
    color: "#FFB703",
    description: "Family and home contacts",
    contacts: [
      {
        id: "mom",
        name: "Mom",
        role: "Family",
        avatarEmoji: "👩",
        messages: [
          {
            id: "home-mom-1",
            text: "Don't forget to eat dinner before studying.",
            time: "7:30 PM",
            fromMe: false,
          },
          {
            id: "home-mom-2",
            text: "Okay, I will eat soon.",
            time: "7:32 PM",
            fromMe: true,
          },
          {
            id: "home-mom-3",
            text: "Also remember to bring your umbrella tomorrow.",
            time: "7:40 PM",
            fromMe: false,
          },
          {
            id: "home-mom-4",
            text: "Thanks, I saw the weather forecast.",
            time: "7:42 PM",
            fromMe: true,
          },
          {
            id: "home-mom-5",
            text: "Your package arrived at home this afternoon.",
            time: "8:10 PM",
            fromMe: false,
          },
          {
            id: "home-mom-6",
            text: "Great, I will open it when I get back.",
            time: "8:12 PM",
            fromMe: true,
          },
        ],
      },
      {
        id: "dad",
        name: "Dad",
        role: "Family",
        avatarEmoji: "👨",
        messages: [
          {
            id: "home-dad-1",
            text: "How is your mobile programming project going?",
            time: "8:10 PM",
            fromMe: false,
          },
          {
            id: "home-dad-2",
            text: "It is going well. I am building a message directory app.",
            time: "8:12 PM",
            fromMe: true,
          },
          {
            id: "home-dad-3",
            text: "Good. Make sure the main feature is clear.",
            time: "8:14 PM",
            fromMe: false,
          },
          {
            id: "home-dad-4",
            text: "Yes, the app now has contact groups, contacts, and message pages.",
            time: "8:15 PM",
            fromMe: true,
          },
          {
            id: "home-dad-5",
            text: "Remember to test it on the Android emulator before submission.",
            time: "8:18 PM",
            fromMe: false,
          },
        ],
      },
      {
        id: "sister",
        name: "Sister",
        role: "Family",
        avatarEmoji: "👧",
        messages: [
          {
            id: "home-sister-1",
            text: "Can I borrow your charger tonight?",
            time: "9:05 PM",
            fromMe: false,
          },
          {
            id: "home-sister-2",
            text: "Sure, but please return it tomorrow morning.",
            time: "9:06 PM",
            fromMe: true,
          },
          {
            id: "home-sister-3",
            text: "Okay, I will leave it on your desk.",
            time: "9:07 PM",
            fromMe: false,
          },
        ],
      },
    ],
  },

  {
    id: "friends",
    title: "Friends",
    icon: "😊",
    color: "#8ECAE6",
    description: "Messages from friends",
    contacts: [
      {
        id: "alex",
        name: "Alex",
        role: "Classmate",
        avatarEmoji: "🧑",
        messages: [
          {
            id: "friends-alex-1",
            text: "Are you going to the library today?",
            time: "2:15 PM",
            fromMe: false,
          },
          {
            id: "friends-alex-2",
            text: "Yes, probably after lunch.",
            time: "2:17 PM",
            fromMe: true,
          },
          {
            id: "friends-alex-3",
            text: "Can we review React Native navigation together?",
            time: "2:20 PM",
            fromMe: false,
          },
          {
            id: "friends-alex-4",
            text: "Sure, I also need to test my message screen.",
            time: "2:22 PM",
            fromMe: true,
          },
          {
            id: "friends-alex-5",
            text: "I found a useful example for search filtering.",
            time: "2:30 PM",
            fromMe: false,
          },
          {
            id: "friends-alex-6",
            text: "Nice, send it to me later.",
            time: "2:31 PM",
            fromMe: true,
          },
        ],
      },
      {
        id: "sophia",
        name: "Sophia",
        role: "Friend",
        avatarEmoji: "👩‍🎨",
        messages: [
          {
            id: "friends-sophia-1",
            text: "Did you finish the TypeScript files?",
            time: "4:00 PM",
            fromMe: false,
          },
          {
            id: "friends-sophia-2",
            text: "Almost. I am adding search and message sending now.",
            time: "4:05 PM",
            fromMe: true,
          },
          {
            id: "friends-sophia-3",
            text: "Nice. The app will look more complete with those features.",
            time: "4:07 PM",
            fromMe: false,
          },
          {
            id: "friends-sophia-4",
            text: "I also changed the avatars to emojis.",
            time: "4:08 PM",
            fromMe: true,
          },
          {
            id: "friends-sophia-5",
            text: "That sounds more colorful and cartoon-like.",
            time: "4:10 PM",
            fromMe: false,
          },
        ],
      },
      {
        id: "ben",
        name: "Ben",
        role: "Roommate",
        avatarEmoji: "😎",
        messages: [
          {
            id: "friends-ben-1",
            text: "Do you want to order dinner together?",
            time: "6:20 PM",
            fromMe: false,
          },
          {
            id: "friends-ben-2",
            text: "Maybe later. I still need to finish some coding.",
            time: "6:22 PM",
            fromMe: true,
          },
          {
            id: "friends-ben-3",
            text: "No problem. I will ask again in an hour.",
            time: "6:23 PM",
            fromMe: false,
          },
        ],
      },
    ],
  },

  {
    id: "school",
    title: "School",
    icon: "🎓",
    color: "#219EBC",
    description: "Course and class messages",
    contacts: [
      {
        id: "professor-lee",
        name: "Professor Lee",
        role: "Mobile Programming",
        avatarEmoji: "👨‍🏫",
        messages: [
          {
            id: "school-prof-1",
            text: "Please submit your React Native project before the deadline.",
            time: "10:00 AM",
            fromMe: false,
          },
          {
            id: "school-prof-2",
            text: "Thank you, professor. I will submit it on time.",
            time: "10:05 AM",
            fromMe: true,
          },
          {
            id: "school-prof-3",
            text: "Remember to include JS or TS source code.",
            time: "10:08 AM",
            fromMe: false,
          },
          {
            id: "school-prof-4",
            text: "I am using TypeScript for the project.",
            time: "10:10 AM",
            fromMe: true,
          },
          {
            id: "school-prof-5",
            text: "Good. Also include screenshots of the main pages if required.",
            time: "10:12 AM",
            fromMe: false,
          },
          {
            id: "school-prof-6",
            text: "Sure, I will capture the group, contact, and message screens.",
            time: "10:14 AM",
            fromMe: true,
          },
        ],
      },
      {
        id: "project-team",
        name: "Project Team",
        role: "Course Group",
        avatarEmoji: "👥",
        messages: [
          {
            id: "school-team-1",
            text: "I finished the group directory screen.",
            time: "1:20 PM",
            fromMe: false,
          },
          {
            id: "school-team-2",
            text: "Great. I will work on the contact list and message page.",
            time: "1:25 PM",
            fromMe: true,
          },
          {
            id: "school-team-3",
            text: "Let's make the UI more colorful.",
            time: "1:28 PM",
            fromMe: false,
          },
          {
            id: "school-team-4",
            text: "Good idea. I added colorful cards and emoji icons.",
            time: "1:30 PM",
            fromMe: true,
          },
          {
            id: "school-team-5",
            text: "Can we add a search bar for stored messages?",
            time: "1:34 PM",
            fromMe: false,
          },
          {
            id: "school-team-6",
            text: "Yes, I added keyword search inside each message page.",
            time: "1:36 PM",
            fromMe: true,
          },
        ],
      },
      {
        id: "registrar",
        name: "Registrar Office",
        role: "University Service",
        avatarEmoji: "🏫",
        messages: [
          {
            id: "school-reg-1",
            text: "Your course registration change has been processed.",
            time: "11:30 AM",
            fromMe: false,
          },
          {
            id: "school-reg-2",
            text: "Thank you for the update.",
            time: "11:35 AM",
            fromMe: true,
          },
          {
            id: "school-reg-3",
            text: "Please check your student portal for the updated timetable.",
            time: "11:40 AM",
            fromMe: false,
          },
        ],
      },
    ],
  },

  {
    id: "work",
    title: "Work",
    icon: "💼",
    color: "#FB8500",
    description: "Work-related contacts",
    contacts: [
      {
        id: "manager",
        name: "Manager",
        role: "Part-time Work",
        avatarEmoji: "🧑‍💼",
        messages: [
          {
            id: "work-manager-1",
            text: "Can you send your available schedule for next week?",
            time: "9:15 AM",
            fromMe: false,
          },
          {
            id: "work-manager-2",
            text: "Sure, I will send it tonight.",
            time: "9:20 AM",
            fromMe: true,
          },
          {
            id: "work-manager-3",
            text: "Thank you. Please also confirm Friday afternoon.",
            time: "9:22 AM",
            fromMe: false,
          },
          {
            id: "work-manager-4",
            text: "Friday afternoon works for me.",
            time: "9:25 AM",
            fromMe: true,
          },
          {
            id: "work-manager-5",
            text: "Great, I added you to the Friday shift.",
            time: "9:30 AM",
            fromMe: false,
          },
        ],
      },
      {
        id: "client",
        name: "Client",
        role: "Project Contact",
        avatarEmoji: "🧑‍💻",
        messages: [
          {
            id: "work-client-1",
            text: "Can you share the latest app design update?",
            time: "3:30 PM",
            fromMe: false,
          },
          {
            id: "work-client-2",
            text: "Yes, I added group icons and a message search feature.",
            time: "3:35 PM",
            fromMe: true,
          },
          {
            id: "work-client-3",
            text: "That sounds good. Does it support sending new messages?",
            time: "3:38 PM",
            fromMe: false,
          },
          {
            id: "work-client-4",
            text: "Yes, the new message is stored in app state.",
            time: "3:40 PM",
            fromMe: true,
          },
          {
            id: "work-client-5",
            text: "Perfect. Please make sure the UI is easy to understand.",
            time: "3:45 PM",
            fromMe: false,
          },
        ],
      },
      {
        id: "coworker",
        name: "Coworker",
        role: "Team Member",
        avatarEmoji: "🤝",
        messages: [
          {
            id: "work-coworker-1",
            text: "I uploaded the document to the shared folder.",
            time: "12:05 PM",
            fromMe: false,
          },
          {
            id: "work-coworker-2",
            text: "Thanks, I will review it after lunch.",
            time: "12:08 PM",
            fromMe: true,
          },
          {
            id: "work-coworker-3",
            text: "Let me know if you need any changes.",
            time: "12:10 PM",
            fromMe: false,
          },
        ],
      },
    ],
  },

  {
    id: "travel",
    title: "Travel",
    icon: "✈️",
    color: "#6C63FF",
    description: "Trips, bookings, and travel plans",
    contacts: [
      {
        id: "travel-agent",
        name: "Travel Agent",
        role: "Trip Planner",
        avatarEmoji: "🧳",
        messages: [
          {
            id: "travel-agent-1",
            text: "Your flight booking has been confirmed.",
            time: "11:10 AM",
            fromMe: false,
          },
          {
            id: "travel-agent-2",
            text: "Great, can you also send me the hotel details?",
            time: "11:12 AM",
            fromMe: true,
          },
          {
            id: "travel-agent-3",
            text: "Yes, I will send the hotel address and check-in time shortly.",
            time: "11:15 AM",
            fromMe: false,
          },
          {
            id: "travel-agent-4",
            text: "Please also check whether airport pickup is available.",
            time: "11:18 AM",
            fromMe: true,
          },
          {
            id: "travel-agent-5",
            text: "Airport pickup is available for an extra fee.",
            time: "11:25 AM",
            fromMe: false,
          },
        ],
      },
      {
        id: "hotel-desk",
        name: "Hotel Desk",
        role: "Accommodation",
        avatarEmoji: "🏨",
        messages: [
          {
            id: "travel-hotel-1",
            text: "Your room is reserved under your name.",
            time: "3:00 PM",
            fromMe: false,
          },
          {
            id: "travel-hotel-2",
            text: "Thank you. What time is check-in?",
            time: "3:05 PM",
            fromMe: true,
          },
          {
            id: "travel-hotel-3",
            text: "Check-in starts at 3 PM. Early check-in depends on availability.",
            time: "3:08 PM",
            fromMe: false,
          },
          {
            id: "travel-hotel-4",
            text: "Can I leave my luggage before check-in?",
            time: "3:10 PM",
            fromMe: true,
          },
          {
            id: "travel-hotel-5",
            text: "Yes, luggage storage is available at the front desk.",
            time: "3:12 PM",
            fromMe: false,
          },
        ],
      },
      {
        id: "airline",
        name: "Airline Support",
        role: "Flight Service",
        avatarEmoji: "🛫",
        messages: [
          {
            id: "travel-airline-1",
            text: "Your flight gate information will be available two hours before departure.",
            time: "6:45 AM",
            fromMe: false,
          },
          {
            id: "travel-airline-2",
            text: "Can I bring one carry-on bag?",
            time: "6:50 AM",
            fromMe: true,
          },
          {
            id: "travel-airline-3",
            text: "Yes, one carry-on bag and one personal item are included.",
            time: "6:55 AM",
            fromMe: false,
          },
        ],
      },
    ],
  },

  {
    id: "health",
    title: "Health",
    icon: "💊",
    color: "#2A9D8F",
    description: "Clinic, fitness, and wellness messages",
    contacts: [
      {
        id: "clinic",
        name: "Clinic",
        role: "Health Appointment",
        avatarEmoji: "🏥",
        messages: [
          {
            id: "health-clinic-1",
            text: "This is a reminder for your appointment tomorrow at 10 AM.",
            time: "5:30 PM",
            fromMe: false,
          },
          {
            id: "health-clinic-2",
            text: "Thank you. I will arrive 10 minutes early.",
            time: "5:32 PM",
            fromMe: true,
          },
          {
            id: "health-clinic-3",
            text: "Please bring your health card and appointment confirmation.",
            time: "5:35 PM",
            fromMe: false,
          },
          {
            id: "health-clinic-4",
            text: "No problem. I will bring both.",
            time: "5:36 PM",
            fromMe: true,
          },
          {
            id: "health-clinic-5",
            text: "If you need to reschedule, please contact us before 6 PM today.",
            time: "5:40 PM",
            fromMe: false,
          },
        ],
      },
      {
        id: "gym-coach",
        name: "Gym Coach",
        role: "Fitness",
        avatarEmoji: "🏋️",
        messages: [
          {
            id: "health-gym-1",
            text: "Today's workout plan is cardio and upper body training.",
            time: "6:20 AM",
            fromMe: false,
          },
          {
            id: "health-gym-2",
            text: "Can we make the session a little shorter today?",
            time: "6:25 AM",
            fromMe: true,
          },
          {
            id: "health-gym-3",
            text: "Sure, we can adjust it to a 40-minute session.",
            time: "6:28 AM",
            fromMe: false,
          },
          {
            id: "health-gym-4",
            text: "Thanks. I have class right after the workout.",
            time: "6:30 AM",
            fromMe: true,
          },
          {
            id: "health-gym-5",
            text: "Then we will focus on the most important exercises first.",
            time: "6:32 AM",
            fromMe: false,
          },
        ],
      },
      {
        id: "pharmacy",
        name: "Pharmacy",
        role: "Medicine Pickup",
        avatarEmoji: "💊",
        messages: [
          {
            id: "health-pharmacy-1",
            text: "Your prescription is ready for pickup.",
            time: "1:15 PM",
            fromMe: false,
          },
          {
            id: "health-pharmacy-2",
            text: "Thank you. What time do you close today?",
            time: "1:20 PM",
            fromMe: true,
          },
          {
            id: "health-pharmacy-3",
            text: "We close at 8 PM today.",
            time: "1:22 PM",
            fromMe: false,
          },
        ],
      },
    ],
  },
];