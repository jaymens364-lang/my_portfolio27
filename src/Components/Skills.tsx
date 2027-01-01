import { Icon, type IconifyIcon } from "@iconify/react";
import claude from "@iconify-icons/logos/claude";
import clion from "@iconify-icons/logos/clion";
import cPlusPlus from "@iconify-icons/logos/c-plusplus";
import codex from "@iconify-icons/logos/codex";
import css from "@iconify-icons/logos/css-3";
import figma from "@iconify-icons/logos/figma";
import git from "@iconify-icons/logos/git";
import github from "@iconify-icons/logos/github-icon";
import html from "@iconify-icons/logos/html-5";
import intellij from "@iconify-icons/logos/intellij-idea";
import java from "@iconify-icons/logos/java";
import javascript from "@iconify-icons/logos/javascript";
import linux from "@iconify-icons/logos/linux-tux";
import nodejs from "@iconify-icons/logos/nodejs";
import openai from "@iconify-icons/logos/openai";
import python from "@iconify-icons/logos/python";
import typescript from "@iconify-icons/logos/typescript";
import ubuntu from "@iconify-icons/logos/ubuntu";
import vite from "@iconify-icons/logos/vite";
import vscode from "@iconify-icons/logos/visual-studio-code";
import { skillGroups } from "../data";

const skillIcons: Record<string, IconifyIcon | IconifyIcon[]> = {
  HTML: html,
  CSS: css,
  Javasript: javascript,
  Javascript: javascript,
  typescript,
  TypeScript: typescript,
  "C++": cPlusPlus,
  Java: java,
  Python: python,
  "VS Code": vscode,
  "Node.js": nodejs,
  Git: git,
  GitHub: github,
  Vite: vite,
  Figma: figma,
  "linux(Ubuntu, Kali)": [linux, ubuntu],
  Claude: claude,
  Codex: codex,
  ChatGPT: openai,
  CLion: clion,
  IntelliJ: intellij,
};

function SkillIcons({ skill }: { skill: string }) {
  const icons = skillIcons[skill];
  if (!icons) return null;

  const iconList = Array.isArray(icons) ? icons : [icons];

  return (
    <span className={`skill-icon${iconList.length > 1 ? " skill-icon--multiple" : ""}`} aria-hidden="true">
      {iconList.map((icon, index) => (
        <Icon key={`${skill}-${index}`} icon={icon} width="18" height="18" />
      ))}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <h2>Skills</h2>
        <div className="skills-grid">
          {skillGroups.map((group) => {
            const hasIcons = group.title === "Languages" || group.title === "Tools";
            const groupClass = hasIcons
              ? ` skill-group--${group.title.toLowerCase()}`
              : "";

            return (
              <div className={`skill-group${groupClass}`} key={group.title}>
                <h3>{group.title}</h3>
                <ul className={`tags${hasIcons ? " tags--with-icons" : ""}`}>
                  {group.items.map((item, index) => (
                    <li key={`${item}-${index}`}>
                      {hasIcons && <SkillIcons skill={item} />}
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}