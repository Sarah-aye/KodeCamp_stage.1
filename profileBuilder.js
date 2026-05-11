const developers = [
  {
    id: 1,
    name: "Amara Johnson",
    track: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    projects: { completed: 8, ongoing: 2 },
    isAvailable: true,
    mentor: { name: "Sarah Chen", specialty: "React" },
  },
  {
    id: 2,
    name: "Chidi Okafor",
    track: "Backend",
    skills: ["Python", "Django", "SQL"],
    projects: { completed: 5, ongoing: 3 },
    isAvailable: false,
    mentor: { name: "James Udo", specialty: "System Design" },
  },
  {
    id: 3,
    name: "Fatima Hassan",
    track: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "Vue", "TypeScript"],
    projects: { completed: 10, ongoing: 1 },
    isAvailable: true,
    mentor: null,
  },
  {
    id: 4,
    name: "Emeka Nwosu",
    track: "Mobile",
    skills: ["Dart", "Flutter"],
    projects: { completed: 3, ongoing: 1 },
    isAvailable: true,
    mentor: { name: "Femi Adeyemi", specialty: "Mobile Architecture" },
  },
  {
    id: 5,
    name: "Zara Ahmed",
    track: "Backend",
    skills: ["Node.js", "Express", "MongoDB", "GraphQL"],
    projects: { completed: 7, ongoing: 2 },
    isAvailable: true,
    mentor: null,
  },
  {
    id: 6,
    name: "Grace Eze",
    track: "Frontend",
    skills: [],
    projects: { completed: 0, ongoing: 0 },
    isAvailable: false,
    mentor: { name: "Sarah Chen", specialty: "React" },
  },
];

// step 1: Profile Cards

const buildProfileCard = () => {
  console.log("STEP-1\n");
  developers.map((developer) => {
    const { name, track, skills, projects, isAvailable, mentor } = developer;

    const availabilityCheck = isAvailable ? "Available" : "Not Available";

    const mentorAvailable = mentor?.name ?? "No mentor assigned";

    const skillsLength =
      skills.length === 0 ? "No skills listed yet" : skills.length;

    console.log(` ${availabilityCheck}, ${mentorAvailable}, ${skillsLength}\n`);
  });
};

buildProfileCard();

// Step 2: Unique skills pool

console.log("STEP-2\n");

const allSkillsPool = developers.flatMap((dev) => dev.skills);
const uniqueSKillsPool = [...new Set(allSkillsPool)].sort();
console.log(`${uniqueSKillsPool}\n`);

// Step 3:Track summery

console.log("STEP-3\n");

const uniqueTracks = developers
  .map((dev) => dev.track)
  .filter((track) => track)
  .reduce((acc, track) => {
    acc[track] = (acc[track] ?? 0) + 1;

    return acc;
  }, {});

console.log(uniqueTracks);

// step 4: Create a new developer object

console.log("STEP-4\n");
const addDeveloper = () => {
  const lastDeveloper = developers[developers.length - 1];
  const newId = lastDeveloper.id + 1;
  const array = {
    id: newId,
    name: "Ayen Ayuen",
    track: "Frontend",
    skills: [],
    projects: { completed: 0, ongoing: 0 },
    isAvailable: false,
    mentor: { name: "Sarah Chen", specialty: "React" },
  };

  console.log([...developers, array]);
  const newArray = [array];
  console.log(
    `Developers length: ${developers.length}, new Developer length: ${newArray.length}\n`,
  );
};

addDeveloper();

// step 5: update a Developer

console.log("STEP-5\n");
const updateDeveloper = () => {
  const updatesObject = {
    id: 4,
    name: "Emeka Nwosu",
    track: "Mobile",
    skills: ["Dart", "Flutter", "HTML", "CSS", "Javascript"],
    projects: { completed: 3, ongoing: 1 },
    isAvailable: false,
    mentor: { name: "Femi Adeyemi", specialty: "Mobile Architecture" },
  };
  const updatedDeveloper = developers.map((dev) => {
    if (dev.id === updatesObject.id)
      return {
        ...dev,
        ...updatesObject,
      };

    return dev;
  });
  console.log(updatedDeveloper);
};

updateDeveloper();

// step 6: Experience ranking

console.log("STEP-6\n");
const mentorWorkload = developers.reduce((acc, dev) => {
  const mentorName = dev.mentor?.name ?? "Unassigned";

  acc[mentorName] = (acc[mentorName] ?? 0) + 1;

  return acc;
}, {});

console.log(mentorWorkload);

// step 7: Experience Ranking

console.log("STEP-7\n");
const arrayCopy = developers.slice();
const allProjects = arrayCopy.sort((a, b) => {
  const { completed: aCompleted, ongoing: aOngoing } = a.projects;
  const { completed: bCompleted, ongoing: bOngoing } = b.projects;

  const aScore = aCompleted + aOngoing;
  const bScore = bCompleted + bOngoing;

  return bScore - aScore;
});

const rankedDevelopers = allProjects.map((dev, index) => ({
  rank: index + 1,
  ...dev,
}));

rankedDevelopers.forEach((dev) => {
  const medal =
    dev.rank === 1 ? "🥇" : dev.rank === 2 ? "🥈" : dev.rank === 3 ? "🥉" : "";
  console.log(`${medal} Rank: ${dev.rank}, ${dev.name}\n `);
});
