// Import your project images
import project1 from './assets/project1.png';
import project2 from './assets/project2.png';
// The import for project3.png has been removed since the file doesn't exist yet.

export const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce site built with the MERN stack.",
    image: project1, // Uses project1.png
    tags: ["React", "Node.js", "MongoDB", "Express"],
    liveUrl: "#", // Replace with your live project URL
    githubUrl: "#", // Replace with your GitHub repo URL
  },
  {
    title: "Task Management App",
    description: "A productivity app to organize tasks and boost efficiency.",
    image: project2, // Uses project2.png
    tags: ["React", "Firebase", "CSS"],
    liveUrl: "#",
    githubUrl: "#",
  },
  // The object for the third project has been removed. We can add it back later.
];