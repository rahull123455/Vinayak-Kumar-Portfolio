import { motion } from "framer-motion";

import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const links = [
  {
    label: "Email",
    value: "coding7860vk@gmail.com",
    href: "mailto:coding7860vk@gmail.com",
    icon: FaEnvelope,
  },

  {
    label: "GitHub",
    value: "github.com/rahull123455",
    href: "https://github.com/rahull123455",
    icon: FaGithub,
  },

  {
    label: "LinkedIn",
    value: "linkedin.com/in/vinayak-k-3840b4251/",
    href: "https://linkedin.com/in/vinayak-k-3840b4251/",
    icon: FaLinkedin,
  },
];

const Contact = () => {

  return (

    <section id="contact" className="px-6 py-24">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="glass max-w-7xl mx-auto rounded-[2rem] p-8 md:p-12"
      >

        <p className="text-blue-400 uppercase tracking-[0.3em] font-semibold">
          Contact
        </p>

        <h2 className="mt-4 text-3xl md:text-5xl font-black">
          Let’s build something great together.
        </h2>

        <div className="mt-12 grid gap-5">

          {links.map((link) => {

            const Icon = link.icon;

            return (

              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="glass rounded-2xl p-6 hover:scale-[1.02] transition"
              >

                <div className="flex items-center gap-4">

                  <span className="text-blue-400 text-xl">
                    <Icon />
                  </span>

                  <div>

                    <p className="text-sm text-slate-400">
                      {link.label}
                    </p>

                    <p className="text-lg">
                      {link.value}
                    </p>

                  </div>

                </div>

              </a>

            );
          })}

        </div>

      </motion.div>

    </section>

  );
};

export default Contact;