export interface TechTerm {
  term: string;
  definition_simple: string;
  analogy: string;
  career_why: string;
}

export const techTerms: TechTerm[] = [
  {
    term: "API (Application Programming Interface)",
    definition_simple: "A set of rules that allows different software applications to communicate with each other.",
    analogy: "Like a waiter in a restaurant taking your order to the kitchen and bringing your food back.",
    career_why: "Almost all modern software relies on APIs to connect services, fetch data, and integrate platforms."
  },
  {
    term: "Cloud Computing",
    definition_simple: "Delivering computing services (servers, storage, databases) over the internet instead of local machines.",
    analogy: "Like renting a fully furnished apartment instead of building and maintaining your own house.",
    career_why: "Companies are moving to the cloud for scalability; knowing cloud platforms (AWS, Azure) is a top hiring requirement."
  },
  {
    term: "Database",
    definition_simple: "An organized collection of structured information or data, typically stored electronically in a computer system.",
    analogy: "Like a highly organized digital filing cabinet where you can instantly find any specific folder.",
    career_why: "Every application needs to store user data; understanding how to query and manage data is fundamental."
  },
  {
    term: "Frontend",
    definition_simple: "The part of a website or application that users interact with directly (the user interface).",
    analogy: "Like the dining area of a restaurant where customers sit, eat, and interact with the staff.",
    career_why: "Crucial for creating engaging user experiences; frontend developers are in high demand across all industries."
  },
  {
    term: "Backend",
    definition_simple: "The behind-the-scenes part of an application that handles logic, database interactions, and server configuration.",
    analogy: "Like the kitchen of a restaurant where the food is prepared, away from the customers' view.",
    career_why: "The backbone of any app; backend engineers ensure systems are secure, fast, and reliable."
  },
  {
    term: "Server",
    definition_simple: "A computer or system that provides resources, data, services, or programs to other computers (clients) over a network.",
    analogy: "Like a librarian who fetches the specific books you request and hands them to you.",
    career_why: "Understanding how servers host applications and handle traffic is essential for deploying any software."
  },
  {
    term: "Git",
    definition_simple: "A distributed version control system that tracks changes in source code during software development.",
    analogy: "Like a magical undo button that also lets you save parallel universes of your project.",
    career_why: "The industry standard for team collaboration; you cannot work on a modern dev team without knowing Git."
  },
  {
    term: "Algorithm",
    definition_simple: "A step-by-step set of instructions or rules designed to solve a specific problem or perform a task.",
    analogy: "Like a recipe for baking a cake: follow the exact steps, and you get the desired result.",
    career_why: "The core of computer science; writing efficient algorithms separates average coders from great engineers."
  },
  {
    term: "Framework",
    definition_simple: "A pre-built structure or foundation of code that developers use to build applications faster.",
    analogy: "Like buying a pre-fabricated house frame instead of cutting every piece of wood yourself.",
    career_why: "Companies use frameworks (like React, Django) to speed up development; knowing them makes you employable."
  },
  {
    term: "SDK (Software Development Kit)",
    definition_simple: "A collection of software tools and programs provided by hardware and software vendors that developers use to build applications for specific platforms.",
    analogy: "Like a specialized toolkit that comes with all the specific wrenches and parts needed to build a specific brand of car.",
    career_why: "Used constantly to integrate third-party services (like Stripe for payments or Google Maps) into your apps."
  },
  {
    term: "IDE (Integrated Development Environment)",
    definition_simple: "A software application that provides comprehensive facilities to computer programmers for software development (code editor, debugger, build tools).",
    analogy: "Like a fully equipped workshop where a carpenter has all their tools within arm's reach.",
    career_why: "Mastering your IDE (like VS Code or IntelliJ) drastically increases your coding speed and productivity."
  },
  {
    term: "Cache",
    definition_simple: "A temporary storage area that stores frequently accessed data so it can be served faster in the future.",
    analogy: "Like keeping your favorite snacks on your desk instead of walking to the kitchen every time you're hungry.",
    career_why: "Critical for system performance; knowing how to cache data prevents apps from crashing under heavy load."
  },
  {
    term: "Microservices",
    definition_simple: "An architectural style that structures an application as a collection of small, independent services communicating over well-defined APIs.",
    analogy: "Like a team of specialists (plumber, electrician, painter) working on a house, rather than one general contractor doing everything.",
    career_why: "Modern enterprise apps use microservices to scale teams and systems independently."
  },
  {
    term: "Containerization (e.g., Docker)",
    definition_simple: "Packaging software code with just the operating system libraries and dependencies required to run the code to create a single lightweight executable.",
    analogy: "Like standardized shipping containers that fit on any ship, truck, or train, regardless of what's inside.",
    career_why: "Ensures code runs exactly the same on your laptop as it does in production; a must-know for DevOps."
  },
  {
    term: "CI/CD (Continuous Integration / Continuous Deployment)",
    definition_simple: "A method to frequently deliver apps to customers by introducing automation into the stages of app development.",
    analogy: "Like an automated assembly line that tests every car part and immediately ships the finished car to the dealership.",
    career_why: "Companies want to release features fast and safely; CI/CD automates the boring and risky parts of deployment."
  },
  {
    term: "Open Source",
    definition_simple: "Software with source code that anyone can inspect, modify, and enhance.",
    analogy: "Like a community garden where anyone can plant seeds, pull weeds, and share the harvest.",
    career_why: "Contributing to open source builds your public portfolio and teaches you how to read complex codebases."
  },
  {
    term: "Full-Stack",
    definition_simple: "A developer who is comfortable working with both backend and frontend technologies.",
    analogy: "Like a chef who can both design the menu (frontend) and cook the food (backend).",
    career_why: "Highly versatile and valuable for startups where engineers need to wear multiple hats."
  },
  {
    term: "UI/UX (User Interface / User Experience)",
    definition_simple: "UI is how a product looks; UX is how it feels and functions for the user.",
    analogy: "UI is the paint and dashboard of a car; UX is how smooth it drives and how easy it is to reach the radio.",
    career_why: "Even the best code is useless if users hate the app; understanding UX makes you a better product engineer."
  },
  {
    term: "Agile",
    definition_simple: "A project management methodology that uses short development cycles (sprints) to focus on continuous improvement in the development of a product.",
    analogy: "Like steering a sailboat by constantly adjusting to the wind, rather than pointing it once and hoping for the best.",
    career_why: "The standard way modern tech teams organize their work; you will participate in Agile ceremonies daily."
  },
  {
    term: "DevOps",
    definition_simple: "A set of practices that combines software development (Dev) and IT operations (Ops) to shorten the systems development life cycle.",
    analogy: "Like the pit crew in a Formula 1 race, ensuring the car (software) keeps running smoothly without stopping the race.",
    career_why: "Bridges the gap between writing code and keeping it running; highly paid and critical for reliability."
  },
  {
    term: "Machine Learning",
    definition_simple: "A subset of AI that enables systems to learn and improve from experience without being explicitly programmed.",
    analogy: "Like teaching a child to recognize a cat by showing them hundreds of pictures, rather than explaining what a cat is.",
    career_why: "Driving the next wave of tech innovation; ML skills are applicable in finance, healthcare, and consumer apps."
  },
  {
    term: "Big Data",
    definition_simple: "Extremely large data sets that may be analyzed computationally to reveal patterns, trends, and associations.",
    analogy: "Like trying to find a specific drop of water in the ocean, but having a super-powered net that catches exactly what you need.",
    career_why: "Companies generate massive data; engineers who can process and extract value from it are highly sought after."
  },
  {
    term: "Cybersecurity",
    definition_simple: "The practice of protecting systems, networks, and programs from digital attacks.",
    analogy: "Like the locks, alarms, and security guards protecting a bank vault.",
    career_why: "With increasing digital threats, security is a top priority; knowing secure coding practices is mandatory."
  },
  {
    term: "Encryption",
    definition_simple: "The process of converting information or data into a code, especially to prevent unauthorized access.",
    analogy: "Like writing a letter in a secret language that only the recipient has the decoder ring for.",
    career_why: "Essential for protecting user privacy and complying with data protection laws (like GDPR)."
  },
  {
    term: "SaaS (Software as a Service)",
    definition_simple: "A software licensing and delivery model in which software is licensed on a subscription basis and is centrally hosted.",
    analogy: "Like subscribing to Netflix instead of buying DVDs.",
    career_why: "The dominant business model in tech today; understanding SaaS architecture is key for modern web development."
  },
  {
    term: "Virtualization",
    definition_simple: "The act of creating a virtual (rather than actual) version of something, including virtual computer hardware platforms, storage devices, and computer network resources.",
    analogy: "Like splitting one large physical pizza into multiple smaller, independent pizzas that people think are whole.",
    career_why: "The foundational technology behind cloud computing; allows efficient use of physical hardware."
  },
  {
    term: "JSON (JavaScript Object Notation)",
    definition_simple: "A lightweight data-interchange format that is easy for humans to read and write and easy for machines to parse and generate.",
    analogy: "Like a universal translator language that all different software programs use to talk to each other.",
    career_why: "The standard format for sending data across the web; you will parse and generate JSON daily."
  },
  {
    term: "Latency",
    definition_simple: "The time it takes for data to pass from one point on a network to another.",
    analogy: "Like the delay between seeing lightning and hearing the thunder.",
    career_why: "Users hate slow apps; optimizing latency is a core part of performance engineering."
  },
  {
    term: "Bandwidth",
    definition_simple: "The maximum rate of data transfer across a given path.",
    analogy: "Like the number of lanes on a highway: more lanes mean more cars (data) can travel at once.",
    career_why: "Important for understanding network constraints, especially for video streaming or large data transfers."
  },
  {
    term: "Refactoring",
    definition_simple: "The process of restructuring existing computer code without changing its external behavior.",
    analogy: "Like reorganizing your closet: you don't throw away clothes, you just make them easier to find and use.",
    career_why: "Crucial for maintaining a healthy codebase over time; prevents 'technical debt' from slowing down the team."
  }
];
