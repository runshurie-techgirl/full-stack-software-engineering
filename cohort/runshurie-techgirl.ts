interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Run Hajir Shurie",
  location: "Garissa, Kenya",
  goals: [
    "become a professional software and AI engineer",
    "build technology that serves African communities",
    "master full-stack development with TypeScript",
  ],
  githubUrl: "https://github.com/runshurie-techgirl",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(me));