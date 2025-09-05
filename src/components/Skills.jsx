import React from "react";

function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "PHP",
    "MySQL",
    "Java",
    "Spring Boot",
    "Hibernate",
    "Git/GitHub",
    "AWS (S3, RDS)",
    "Figma",
    "MS Office"
  ];

  return (
    <section className="skills-section" id="skills">
      <h2>Skills</h2>
      <ul className="skills-list">
        {skills.map((skill, index) => (
          <li key={index} className="skill-item">{skill}</li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
 
