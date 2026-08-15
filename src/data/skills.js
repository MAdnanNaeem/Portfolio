import {
  SiReact, SiAngular, SiJavascript, SiTypescript, SiHtml5, SiBootstrap,
  SiDotnet, SiNodedotjs, SiLaravel, SiPhp,
  SiMysql, SiMongodb, SiPostgresql,
  SiDocker, SiGit, SiPostman, SiJirasoftware,
  SiAnthropic, SiGithubcopilot, SiLangchain, SiHuggingface,
} from 'react-icons/si'
import { Database, Cloud, Sparkles } from 'lucide-react'

export const skillCategories = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', icon: SiReact },
      { name: 'Angular', icon: SiAngular },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'Bootstrap', icon: SiBootstrap },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: '.NET Core', icon: SiDotnet },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Laravel', icon: SiLaravel },
      { name: 'PHP', icon: SiPhp },
    ],
  },
  {
    category: 'Database',
    items: [
      { name: 'SQL Server', icon: Database },
      { name: 'MySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'PostgreSQL', icon: SiPostgresql },
    ],
  },
  {
    category: 'Cloud & DevOps',
    items: [
      { name: 'Azure', icon: Cloud },
      { name: 'AWS', icon: Cloud },
      { name: 'Docker', icon: SiDocker },
      { name: 'Git', icon: SiGit },
    ],
  },
  {
    category: 'AI Tools',
    items: [
      { name: 'ChatGPT / OpenAI API', icon: Sparkles },
      { name: 'Claude', icon: SiAnthropic },
      { name: 'GitHub Copilot', icon: SiGithubcopilot },
      { name: 'LangChain', icon: SiLangchain },
      { name: 'Hugging Face', icon: SiHuggingface },
    ],
  },
  {
    category: 'Tools & PM',
    items: [
      { name: 'Postman', icon: SiPostman },
      { name: 'Jira', icon: SiJirasoftware },
    ],
  },
]
