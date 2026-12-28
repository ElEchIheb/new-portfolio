/** Skill names are the same in both languages; only the group names change. */
export const SKILLS = {
  frontend: ["React", "Next.js", "Angular", "Vue", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind", "Sass", "Bootstrap", "Vite", "GSAP", "Ionic", "Twig"],
  backend: ["Node.js", "NestJS", "Express", "FastAPI", "Django", "Symfony", "Laravel", "Spring Boot", ".NET", "PHP", "Java", "GraphQL", "REST APIs", "SQLAlchemy", "Nginx"],
  ai: ["Python", "R", "NLP", "TensorFlow", "PyTorch", "Keras", "scikit-learn", "OpenCV", "CNN", "RNN", "LSTM", "TF-IDF", "Semantic similarity", "Model evaluation", "Streamlit", "n8n", "Multi-agent systems"],
  data: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "SQLite", "Firebase", "Prisma", "SQL", "PL/SQL"],
  devops: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Terraform", "Ansible", "SonarQube", "Nexus", "Prometheus", "Grafana", "Azure", "AWS", "Google Cloud", "Linux", "Bash", "PowerShell", "Cybersecurity"],
  mobile: ["Flutter", "Dart", "Android Studio", "Godot", "Unity", "Unreal Engine", "Blender", "C", "C++", "Lua"],
  tools: ["Git", "GitHub", "GitLab", "VS Code", "IntelliJ", "Eclipse", "Postman", "Figma", "Notion", "Photoshop", "Canva"],
} satisfies Record<string, string[]>;
