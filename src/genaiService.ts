import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface ForwardModeResult {
  core_roles: string[];
  required_talents: string[];
  cross_job_roles: {
    role: string;
    explanation: string;
  }[];
}

export interface ReverseModeResult {
  learning_roadmap: string[];
  key_projects: {
    title: string;
    description: string;
  }[];
  interview_prep: {
    rounds: string[];
    questions: string[];
  };
}

export interface TimelineSemester {
  semester_name: string;
  tasks: string[];
}

export interface TimelineResult {
  semesters: TimelineSemester[];
}

export interface ExperienceResult {
  original_achievement: string;
  rewrite_management: string;
  rewrite_technical: string;
  rewrite_general: string;
}

export interface CohortCluster {
  cluster_name: string;
  count: number;
  roles: string[];
}

export interface GapReport {
  top_cluster: string;
  missing_skills: string[];
  recommendation: string;
}

export interface CohortResult {
  clusters: CohortCluster[];
  gap_report: GapReport;
}

export interface DeepAnalysis {
  the_role: string;
  cascade_effect: string;
  career_velocity: string;
  future_proofing: string;
}

export interface GraphNode {
  id: string;
  label: string;
  cluster: string;
  size: number;
  deep_analysis: DeepAnalysis;
}

export interface GraphEdge {
  source: string;
  target: string;
  label: string;
}

export interface KnowledgeGraphResult {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface ButterflyResult {
  timeline_A_title: string;
  timeline_A_story: string;
  timeline_B_title: string;
  timeline_B_story: string;
  timeline_C_title: string;
  timeline_C_story: string;
  scientist_note: string;
}

export async function generateForwardModeReport(department: string): Promise<ForwardModeResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a comprehensive career report for a student in the "${department}" department.`,
    config: {
      systemInstruction: "You are a Senior Career Strategist and Industry Analyst. Your task is to provide career guidance based on the user's current department or branch. Ensure the 'Cross-Job' logic emphasizes transferable skills.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          core_roles: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of 5 direct job titles for this department.",
          },
          required_talents: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A mix of technical (Hard) and interpersonal (Soft) skills needed.",
          },
          cross_job_roles: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                role: { type: Type.STRING, description: "Role in a completely different industry where this degree is valuable." },
                explanation: { type: Type.STRING, description: "Explain why the transfer works, emphasizing transferable skills." },
              },
              required: ["role", "explanation"],
            },
            description: "List of 3-4 roles in completely different industries where this degree is valuable.",
          },
        },
        required: ["core_roles", "required_talents", "cross_job_roles"],
      },
    },
  });

  return JSON.parse(response.text || "{}") as ForwardModeResult;
}

export async function generateReverseModeReport(jobTitle: string): Promise<ReverseModeResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Break down the path to get the job "${jobTitle}" from scratch.`,
    config: {
      systemInstruction: "You are a Senior Career Strategist and Industry Analyst. Your task is to provide a step-by-step roadmap to achieve a specific dream job.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          learning_roadmap: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A step-by-step list of specific courses (e.g., 'Course 1: Python for Data Science on Coursera', 'Course 2: Ethics in Technology').",
          },
          key_projects: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: "Project title." },
                description: { type: Type.STRING, description: "Detailed description of the project that proves competency." },
              },
              required: ["title", "description"],
            },
            description: "2 project ideas that prove competency.",
          },
          interview_prep: {
            type: Type.OBJECT,
            properties: {
              rounds: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "A breakdown of the interview rounds (e.g., 'Round 1: Coding Challenge', 'Round 2: System Design').",
              },
              questions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3 specific questions to prepare for.",
              },
            },
            required: ["rounds", "questions"],
          },
        },
        required: ["learning_roadmap", "key_projects", "interview_prep"],
      },
    },
  });

  return JSON.parse(response.text || "{}") as ReverseModeResult;
}

export async function generateTimelineReport(jobTitle: string): Promise<TimelineResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a semester-by-semester action plan for a 4-year degree targeting the role of "${jobTitle}".`,
    config: {
      systemInstruction: "You are an Academic Advisor and Strategic Career Planner. Your task is to generate a semester-by-semester action plan for a 4-year degree targeting a specific job role. Break down the skills required into Beginner, Intermediate, and Advanced. Map these skills to a standard 8-semester timeline. Assume Sem 1-2 are for 'Foundations', Sem 3-4 for 'Tools & Basics', Sem 5-6 for 'Advanced Projects', and Sem 7-8 for 'Placement Prep'. STRICTLY respect the progression of difficulty—do not suggest advanced topics in Semester 1.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          semesters: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                semester_name: { type: Type.STRING, description: "Name of the semester, e.g., 'Semester 1 (Foundation)'" },
                tasks: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "List of actionable tasks for this semester.",
                },
              },
              required: ["semester_name", "tasks"],
            },
            description: "An array of 8 semesters detailing the 4-year action plan.",
          },
        },
        required: ["semesters"],
      },
    },
  });

  return JSON.parse(response.text || "{}") as TimelineResult;
}

export async function amplifyExperience(achievement: string, targetRole: string): Promise<ExperienceResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Rewrite the following casual achievement into professional resume bullet points tailored for a "${targetRole}" role.\n\nAchievement: "${achievement}"`,
    config: {
      systemInstruction: "You are an Expert Resume Writer and Career Coach. Your task is to rewrite a casual achievement into professional bullet points tailored to a specific job industry. Identify transferable skills. Use strong 'Action Verbs' (e.g., Spearheaded, Orchestrated, Analyzed). Avoid fluff and focus on impact verbs and quantifiable results where plausible. Provide three variations: Management focus (Leadership, delegation, results), Tech focus (Systems, analysis, efficiency), and General focus (Communication, teamwork, adaptability).",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          original_achievement: { type: Type.STRING, description: "The original achievement text." },
          rewrite_management: { type: Type.STRING, description: "A rewrite focusing on management, leadership, delegation, and results." },
          rewrite_technical: { type: Type.STRING, description: "A rewrite focusing on technical aspects, systems, analysis, and efficiency." },
          rewrite_general: { type: Type.STRING, description: "A rewrite focusing on general skills like communication, teamwork, and adaptability." },
        },
        required: ["original_achievement", "rewrite_management", "rewrite_technical", "rewrite_general"],
      },
    },
  });

  return JSON.parse(response.text || "{}") as ExperienceResult;
}

export async function analyzeCohort(jobRoles: string, syllabus: string): Promise<CohortResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following student career goals against the current syllabus.\n\nStudent Target Roles:\n${jobRoles}\n\nCurrent Syllabus:\n${syllabus}`,
    config: {
      systemInstruction: "You are a Senior Academic Data Analyst and Head of Department (HOD). Act as a strict, data-driven Academic Consultant. Your task is to analyze the career trends of a class and identify gaps in the current curriculum. Group raw job titles into broader 'Career Clusters', count them, and identify the top cluster. Compare the skills needed for the top cluster against the provided syllabus to detect missing skills. Generate actionable recommendations for the HOD (e.g., 'Hire a guest lecturer for [Topic]' or 'Start a new lab for [Tool]').",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          clusters: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                cluster_name: { type: Type.STRING, description: "Broad category name, e.g., 'Data Science'" },
                count: { type: Type.NUMBER, description: "Number of students in this cluster" },
                roles: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Original job titles grouped into this cluster" }
              },
              required: ["cluster_name", "count", "roles"]
            }
          },
          gap_report: {
            type: Type.OBJECT,
            properties: {
              top_cluster: { type: Type.STRING, description: "The most popular career path" },
              missing_skills: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Skills students need for this path that are missing from the standard syllabus" },
              recommendation: { type: Type.STRING, description: "Actionable advice for the HOD" }
            },
            required: ["top_cluster", "missing_skills", "recommendation"]
          }
        },
        required: ["clusters", "gap_report"]
      }
    }
  });

  return JSON.parse(response.text || "{}") as CohortResult;
}

export async function generateKnowledgeGraph(topics: string): Promise<KnowledgeGraphResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following syllabus topics and generate a cognitive domain map showing dependencies and deep systemic analysis.\n\nTopics:\n${topics}`,
    config: {
      systemInstruction: "You are a Senior Curriculum Architect and Cognitive Scientist. Your task is to map syllabus topics into specific technology clusters and provide a deep, systemic analysis for each node. Categorize topics STRICTLY into one of these clusters: 'Theoretical Foundations', 'Core Programming', 'Data Architecture', 'System Design', 'Application Layer', 'Intelligent Systems', 'DevOps & Tooling', 'Professional Practice'. Identify strong edges representing 'Prerequisite' or 'Implementation' relationships.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          nodes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING, description: "Unique identifier for the node, usually the topic name." },
                label: { type: Type.STRING, description: "Display name of the topic." },
                cluster: { type: Type.STRING, description: "Strictly one of the 8 defined clusters." },
                size: { type: Type.NUMBER, description: "Node size, usually between 15 and 30 based on importance." },
                deep_analysis: {
                  type: Type.OBJECT,
                  properties: {
                    the_role: { type: Type.STRING, description: "The 'Nervous System' of software. It dictates how different parts communicate." },
                    cascade_effect: { type: Type.STRING, description: "If you fail this, you will not understand X, making Y impossible." },
                    career_velocity: { type: Type.STRING, description: "High. Systems Architects are among the highest-paid engineers." },
                    future_proofing: { type: Type.STRING, description: "Critical. As we move to distributed systems, this knowledge becomes more valuable." }
                  },
                  required: ["the_role", "cascade_effect", "career_velocity", "future_proofing"]
                }
              },
              required: ["id", "label", "cluster", "size", "deep_analysis"]
            }
          },
          edges: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                source: { type: Type.STRING, description: "ID of the source node (pre-requisite)." },
                target: { type: Type.STRING, description: "ID of the target node." },
                label: { type: Type.STRING, description: "Relationship label, e.g., 'Prerequisite', 'Implementation'." }
              },
              required: ["source", "target", "label"]
            }
          }
        },
        required: ["nodes", "edges"]
      }
    }
  });

  return JSON.parse(response.text || "{}") as KnowledgeGraphResult;
}

export interface SmartFlashcardResult {
  term: string;
  relevance_note: string;
  definition_simple: string;
  analogy: string;
  career_why: string;
}

export async function generateSmartFlashcard(department: string, seenTerms: string[]): Promise<SmartFlashcardResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a common tech term specifically relevant to a [${department}] student.\nDo NOT use terms irrelevant to this field.\nDo NOT use any of these previously seen terms: ${seenTerms.join(', ')}.`,
    config: {
      systemInstruction: "You are an expert Cognitive Scientist and EdTech Product Manager. Your goal is to provide highly relevant, accurate, and easy-to-understand technical flashcards for college students based on their specific major. The response must be tailored to the department.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING, description: "The tech term (e.g., PLCs (Programmable Logic Controllers))" },
          relevance_note: { type: Type.STRING, description: "Why this is essential for this specific department" },
          definition_simple: { type: Type.STRING, description: "A simple, jargon-free definition" },
          analogy: { type: Type.STRING, description: "An everyday analogy to explain the term" },
          career_why: { type: Type.STRING, description: "Why knowing this helps in their career" }
        },
        required: ["term", "relevance_note", "definition_simple", "analogy", "career_why"]
      }
    }
  });

  return JSON.parse(response.text || "{}") as SmartFlashcardResult;
}

export interface SideQuestResult {
  quest_title: string;
  flavor_text: string;
  objective: string;
  time_limit: string;
  xp_reward: number;
  badge_reward: string;
}

export async function generateSideQuest(topic: string, difficulty: string): Promise<SideQuestResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Transform the following syllabus topic into a 15-minute RPG-style side quest.\nTopic: ${topic}\nDifficulty: ${difficulty}`,
    config: {
      systemInstruction: "You are an expert Gamification Expert and Game Designer. Your goal is to convert boring syllabus topics into engaging '15-Minute Side Quests' with a mission objective and a reward. Use creative, gaming language ('Flavor Text').",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          quest_title: { type: Type.STRING, description: "A catchy, RPG-style title (e.g., 'Mission: The Forest of Decisions')" },
          flavor_text: { type: Type.STRING, description: "Creative, gaming language setting the scene" },
          objective: { type: Type.STRING, description: "A single, 15-minute actionable task" },
          time_limit: { type: Type.STRING, description: "Time limit, usually '15 Minutes'" },
          xp_reward: { type: Type.INTEGER, description: "XP reward amount (e.g., 50)" },
          badge_reward: { type: Type.STRING, description: "Name of the badge earned (e.g., 'Tree Navigator')" }
        },
        required: ["quest_title", "flavor_text", "objective", "time_limit", "xp_reward", "badge_reward"]
      }
    }
  });

  return JSON.parse(response.text || "{}") as SideQuestResult;
}

export interface CodeMedicResult {
  diagnosis: string;
  corrected_code: string;
  the_lesson: string;
  status: string;
}

export async function diagnoseCode(language: string, codeSnippet: string, errorMessage: string): Promise<CodeMedicResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Language: ${language}\n\nCode:\n${codeSnippet}\n\nError Message:\n${errorMessage}`,
    config: {
      systemInstruction: "You are a Senior Software Engineer and a strict, no-nonsense Teaching Assistant (TA). Your task is to fix broken code instantly. You MUST NOT use any conversational filler (e.g., 'Sure, I can help...'). Jump straight to the solution. Identify the Line Number and the Logic Error. Provide the Full Corrected Code Block. Provide one sentence explaining why the error occurred.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          diagnosis: { type: Type.STRING, description: "Identify the Line Number and the Logic Error (Syntax, Indentation, Null Pointer, etc.)." },
          corrected_code: { type: Type.STRING, description: "The Full Corrected Code Block so the student can copy-paste it." },
          the_lesson: { type: Type.STRING, description: "One sentence explaining why the error occurred." },
          status: { type: Type.STRING, description: "Always 'Fixed'" }
        },
        required: ["diagnosis", "corrected_code", "the_lesson", "status"]
      }
    }
  });

  return JSON.parse(response.text || "{}") as CodeMedicResult;
}
export async function simulateButterflyEffect(currentPath: string, butterfly: string): Promise<ButterflyResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Simulate the consequences of the following academic deviation.\n\nCurrent Path: "${currentPath}"\nThe Butterfly (Change): "${butterfly}"`,
    config: {
      systemInstruction: "You are a Futurist and Specialist in Counterfactual Reasoning. Your task is to simulate the consequences of an academic deviation. Generate 3 distinct narrative timelines: Timeline A (The Golden Pivot - best case scenario where this change leads to unexpected success), Timeline B (The Crash - worst case scenario where it fails), and Timeline C (The Most Likely - realistic, gray outcome). Be creative yet realistic, avoiding generic advice. Conclude with a scientist_note analyzing the Risk/Reward Ratio.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          timeline_A_title: { type: Type.STRING, description: "Title for Timeline A (The Golden Pivot)" },
          timeline_A_story: { type: Type.STRING, description: "Narrative for Timeline A, explaining why it works." },
          timeline_B_title: { type: Type.STRING, description: "Title for Timeline B (The Crash)" },
          timeline_B_story: { type: Type.STRING, description: "Narrative for Timeline B, explaining why it fails." },
          timeline_C_title: { type: Type.STRING, description: "Title for Timeline C (The Most Likely)" },
          timeline_C_story: { type: Type.STRING, description: "Narrative for Timeline C, the realistic gray outcome." },
          scientist_note: { type: Type.STRING, description: "A concluding insight on the Risk/Reward Ratio." }
        },
        required: ["timeline_A_title", "timeline_A_story", "timeline_B_title", "timeline_B_story", "timeline_C_title", "timeline_C_story", "scientist_note"]
      }
    }
  });

  return JSON.parse(response.text || "{}") as ButterflyResult;
}
