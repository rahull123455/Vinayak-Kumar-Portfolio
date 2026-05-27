import { motion } from "framer-motion";

const stats = [
  {
    value: "10+",
    label: "Projects Built",
  },

  {
    value: "Full Stack",
    label: "Development Focus",
  },

  {
    value: "Android",
    label: "App Development",
  },
];

const About = () => {

  return (

    <section id="about" className="px-6 py-24">

      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass rounded-3xl p-8 md:p-10"
        >

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            About Me
          </p>

          <h2 className="mt-4 text-3xl md:text-5xl font-black">
            Building premium digital experiences.
          </h2>

          <p className="mt-6 text-slate-300 leading-8">

            I’m a passionate developer focused on
            creating responsive, modern, and scalable
            applications with premium UI/UX.

            I specialize in Full-Stack Development,
            Android Applications, modern frontend
            technologies, and user-focused experiences.

          </p>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-4"
        >

          {stats.map((item) => (

            <div
              key={item.label}
              className="glass rounded-3xl p-6"
            >

              <p className="text-4xl font-black">
                {item.value}
              </p>

              <p className="mt-2 text-slate-300">
                {item.label}
              </p>

            </div>

          ))}

        </motion.div>

      </div>

    </section>

  );
};

export default About;