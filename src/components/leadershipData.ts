
const base = "/images/leadership";

export const leadershipData = [
  {
    id: "ieee-ias",
    organization: "IEEE Industry Applications Society",
    university: "Uva Wellassa University",
    position: "Secretary",
    duration: "March 2026 – Present",
    previousPosition: "Editorial Member",
    previousDuration: "April 2025 – March 2026",

    appointmentPhotos: [
      `${base}/ieee-ias/appointment/secretary-appointment.jpeg`,
      `${base}/ieee-ias/appointment/exco.jpeg`,
    ],

    events: [
      {
        title: "ITERA – Phase I",
        role: "Organizing Team Member",
        description:
          "Contributed to organizing a technical initiative by IEEE IAS UWU, exploring Machine Learning fundamentals and real-world applications.",
        photos: [
          `${base}/ieee-ias/itera/itera.jpeg`,
          `${base}/ieee-ias/itera/itera-thank-you-speech.jpeg`,
        ],
      },
      {
        title: "VisionFusion V1.0 – Bug Hunt",
        role: "Organizing Committee Member",
        description:
          "Contributed to a software engineering initiative focused on debugging, problem-solving, and effective teamwork.",
        photos: [
          `${base}/ieee-ias/bug-hunt/bug-hunt.jpeg`,
        ],
      },
      {
        title: "VisionFusion V1.0 | TechCareerX v3.1",
        role: "Organizing Committee Member",
        description:
          "Supported the organization of a professional development session focused on career growth, industry readiness, and personal branding.",
        photos: [
          `${base}/ieee-ias/techcareerx/techcareerx.jpeg`,
        ],
      },
    ],
  },

  {
    id: "ms-club",
    organization: "MS Club",
    university: "Uva Wellassa University",
    position: "Junior Treasurer",
    duration: "January 2026 – Present",

    appointmentPhotos: [
      `${base}/ms-club/appointment/junior-treasurer-appointment.jpeg`,
    ],

    events: [
      {
        title: "HackMS’26",
        role: "Treasurer · Organizing Team",
        description:
          "Contributed to organizing an overnight hackathon and Internship Pathday sponsored by Random Software Ltd, featuring mock interviews for QA and Software Engineer positions.",
        photos: [
          `${base}/ms-club/hackms26/hackathon-night.jpeg`,
          `${base}/ms-club/hackms26/internship-pathway-ms.jpeg`,
        ],
      },
      {
        title: "InnovateX",
        role: "Volunteer",
        description:
          "Contributed to InnovateX as a volunteer through MS Club engagement.",
        photos: [
          `${base}/ms-club/innovatex/innovatex.jpeg`,
          `${base}/ms-club/innovatex/thank-you-speech.jpeg`,
        ],
      },
    ],
  },
];

export const volunteeringData = [
  {
    organization: "IEEE",

    events: [
      {
        title: "IMPETUS 2026",
        role: "Program Committee Member",
        description:
          "Contributed to an international research conference jointly hosted by the Faculty of Applied Sciences, UWU, and the IEEE UWU Student Branch, gaining valuable exposure to the research community.",
        photos: [
          `${base}/volunteering/ieee/impetus/impetus.jpeg`,
          `${base}/volunteering/ieee/impetus/impetus-grp.jpeg`,
        ],
      },
      {
        title: "Jumboree",
        role: "Volunteer",
        description:
          "Contributed to Jumboree as a volunteer through IEEE community engagement.",
        photos: [
          `${base}/volunteering/ieee/jumboree/jumboree.jpeg`,
          `${base}/volunteering/ieee/jumboree/jumboree-exco.jpeg`,
        ],
      },
      {
        title: "Maze Master 2025",
        role: "Organizing Committee Member",
        description:
          "Contributed to a robotics event organized by IEEE Robotics and Automation Society UWU, promoting innovation and technical problem-solving.",
        photos: [
          `${base}/volunteering/ieee/mazemaster/mazemaster.jpeg`,
        ],
      },
    ],
  },

  {
    organization: "Rotaract",

    events: [
      {
        title: "Hello Homies",
        role: "Event Secretary",
        description:
          "Served as Secretary for a Rotaract Club initiative that fostered connection, collaboration, and creativity.",
        photos: [
          `${base}/volunteering/rotaract/hello-homies.png`,
        ],
      },
      {
        title: "Rata Wate 2.0",
        role: "Event Secretary",
        description:
          "Served as Secretary for an event organized by the Rotaract Club of Uva Wellassa University – Badulla, collaborating with the organizing committee.",
        photos: [
          `${base}/volunteering/rotaract/ratawate.png`,
        ],
      },
    ],
  },
];
