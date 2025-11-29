import {
  Attributions,
  Contribution,
  Engineering,
  Home,
  Members,
  Model,
} from "./contents";
import { Design } from "./contents/design/design";
import { IntegratedHumanPractices } from "./contents/integratedhumanpractices";
import { LabNotebook } from "./contents/labnotebook/labnotebook";
import { Education } from "./contents/education";
import { Safety } from "./contents/safety";
import { Awards } from "./contents/awards";

interface Base {
  name: string | undefined;
}

class Folder implements Base {
  name: string | undefined;
  folder: Page[] | undefined;
}

class Page implements Base {
  name: string | undefined;
  title: string | undefined;
  path: string | undefined;
  component: React.FC | undefined;
  lead: string | undefined;
}

const Pages: (Page | Folder)[] = [
  {
    name: "Home",
    title: "Home",
    path: "/",
    component: Home,
    lead: "Your iGEM Journey Begins Here! We wish you a successful and rewarding season!",
  },
  {
    name: "Team",
    folder: [
      {
        name: "Members",
        title: "Meet Our Team",
        path: "/team",
        component: Members,
        lead: "This page is dedicated to introducing the individuals who made our iGEM project possible. Here, you'll find information about our team members, instructors, and advisors.",
      },
      {
        name: "Attributions",
        title: "Attributions",
        path: "/attributions",
        component: Attributions,
        lead: "Accurate attribution is essential in the iGEM Competition. It ensures that the judges can properly assess your team's contributions and recognize the support provided by external collaborators. This page is dedicated to fulfilling the Attributions requirement for judging.",
      },
    ],
  },
  {
    name: "Project",
    folder: [
      {
        name: "Design",
        title: "Project Design",
        path: "/design",
        component: Design,
        lead: "Describe your contributions to the iGEM Registry of Standard Biological Parts.",
      },
      {
        name: "Engineering",
        title: "Engineering Success",
        path: "/engineering",
        component: Engineering,
        lead: "Demonstrate engineering success in a technical aspect of your project by going through at least one iteration of the engineering design cycle.",
      },
      {
        name: "Lab Notebook",
        title: "Lab Notebook",
        path: "/lab-notebook",
        component: LabNotebook,
        lead: "This serves as a chronological record of your team's progress throughout the season. It documents your daily activities, experiments, discussions, and decisions.",
      },
      {
        name: "Model",
        title: "Model",
        path: "/model",
        component: Model,
        lead: "This serves as a chronological record of your team's progress throughout the season. It documents your daily activities, experiments, discussions, and decisions.",
      },
      {
        name: "Safety",
        title: "Safety",
        path: "/safety-and-security",
        component: Safety,
        lead: "Describe how your team identified and addressed potential safety issues associated with your project.",
      },
      {
        name: "Contribution",
        title: "Contribution",
        path: "/contribution",
        component: Contribution,
        lead: "Describe how your team identified and addressed potential safety issues associated with your project.",
      },
    ],
  },
  {
    name: "Human Practices",
    folder: [
      {
        name: "Integrated Human Practices",
        title: "Integrated Human Practices",
        path: "/human-practices",
        component: IntegratedHumanPractices,
        lead: "Describe how your team identified and addressed potential safety issues associated with your project.",
      },
      {
        name: "Education",
        title: "Education",
        path: "/education",
        component: Education,
        lead: "Describe how your team identified and addressed potential safety issues associated with your project.",
      },
    ],
  },
  {
    name: "Awards",
    title: "Awards",
    path: "/awards",
    component: Awards,
    lead: "Celebrate Our Achievements! Discover the awards and recognitions our team has earned throughout the iGEM competition.",
  },
];

export default Pages;
