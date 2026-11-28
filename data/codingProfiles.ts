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
    highlight: "Active Open Source Repositories",
    description: "Explore source code for full-stack systems, disaster relief coordination, and Python prototypes.",
    category: "Version Control",
    iconName: "Github",
  },
  {
    platform: "LinkedIn",
    username: "gauravagarwa1",
    url: "https://linkedin.com/in/gauravagarwa1/",
    highlight: "Professional Network & Updates",
    description: "Connect for entry-level software developer roles, engineering internships, and tech collaborations.",
    category: "Professional",
    iconName: "Linkedin",
  },
  {
    platform: "HackerRank",
    username: "5-Star Profile",
    url: "https://www.hackerrank.com/profile/gauravagarwa1", // fallback/placeholder format
    highlight: "5-Star Problem Solver",
    description: "Demonstrated competence across algorithm challenges, core data structures, and SQL queries.",
    category: "Competitive Programming",
    iconName: "Terminal",
  },
  {
    platform: "LeetCode",
    username: "gauravagarwa1",
    url: "https://leetcode.com/u/gauravagarwa1/", // fallback/placeholder format
    highlight: "DSA & Problem Solving",
    description: "Consistent practice covering arrays, trees, dynamic programming, graphs, and system design patterns.",
    category: "Problem Solving",
    iconName: "Code2",
  },
  {
    platform: "GeeksforGeeks",
    username: "gauravagarwa1",
    url: "https://www.geeksforgeeks.org/user/gauravagarwa1/", // fallback/placeholder format
    highlight: "Algorithms & CS Fundamentals",
    description: "Exploration of standard computer science theory, Java/C++ problem sets, and interview preparations.",
    category: "Problem Solving",
    iconName: "Brain",
  },
];
