export interface CodingProfile {
  platform: string;
  username: string;
  url: string;
  highlight: string;
  description: string;
  category: "Version Control" | "Professional" | "Competitive Programming" | "Problem Solving";
  iconName: string;
}

export const codingProfiles: CodingProfile[] = [
  {
    platform: "GitHub",
    username: "gauravagarwa1",
    url: "https://github.com/gauravagarwa1",
    highlight: "Project Repositories",
    description: "Browse source code, application prototypes, data projects, and documentation.",
    category: "Version Control",
    iconName: "Github",
  },
  {
    platform: "LinkedIn",
    username: "gauravagarwa1",
    url: "https://www.linkedin.com/in/gauravagarwa1/",
    highlight: "Professional Network",
    description: "Connect for software development opportunities, internships, and technical collaboration.",
    category: "Professional",
    iconName: "Linkedin",
  },
];
