
import { motion } from "framer-motion";

function Education() {
  const education = [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      college: "CIMAGE College",
      university: "Patliputra University",
      year: "2024 – 2027",
      status: "Currently Pursuing",
    },
    {
      degree: "Intermediate",
      college: "Bihar School Examination Board",
      university: "BSEB",
      year: "2022 – 2024",
      status: "Completed",
    },
    {
      degree: "Matriculation",
      college: "Bihar School Examination Board",
      university: "BSEB",
      year: "2022",
      status: "Completed",
    },
  ];

  return (
    <section className="education section-padding" id="education">
      <span className="section-tag">MY JOURNEY</span>

      <h2>
        My <span>Education</span>
      </h2>

      <div className="education-list">
        {education.map((item, index) => (
          <motion.div
            className="education-card"
            key={item.degree}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
          >
            <span className="education-year">{item.year}</span>

            <h3>{item.degree}</h3>

            <p>{item.college}</p>

            <span className="education-university">
              {item.university}
            </span>

            <span className="education-status">
              {item.status}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Education;
