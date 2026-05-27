import { motion } from "framer-motion";

const skills = [
  "React",
  "JavaScript",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "MongoDB",
  "Firebase",
  "Android",
  "Kotlin",
  "Java",
];

const Skills = () => {

  return (

    <section id="skills" className="px-6 py-24">

      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <p className="text-blue-400 uppercase tracking-[0.3em] font-semibold">
            Skills
          </p>

          <h2 className="mt-4 text-3xl md:text-5xl font-black">
            Technologies I work with.
          </h2>

        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-5">

          {skills.map((skill, index) => (

            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              className="glass rounded-2xl p-6 text-center hover:scale-105 transition"
            >

              <h3 className="font-bold text-lg">
                {skill}
              </h3>

            </motion.div>

          ))}

        </div>

      </div>

    </section>

  );
};

export default Skills;