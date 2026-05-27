import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const links = [
  {
    label: "Email",
    value: "your.email@example.com",
    href: "mailto:your.email@example.com",
    icon: FaEnvelope,
  },
  {
    label: "GitHub",
    value: "github.com/your-username",
    href: "https://github.com/your-username",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/your-profile",
    href: "https://linkedin.com/in/your-profile",
    icon: FaLinkedin,
  },
];

const Contact = () => {
  return (
    <section id="contact" className="px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="glass max-w-7xl mx-auto rounded-[2rem] p-8 md:p-12"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
          Contact
        </p>
        <div className="mt-4 grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <h2 className="text-3xl font-black md:text-5xl">
              Open to internships, freelance work, and strong product teams.
            </h2>
            <p className="mt-6 max-w-2xl leading-8 text-slate-300">
              Replace the placeholder contact links below with your real email,
              GitHub, and LinkedIn before publishing this portfolio.
            </p>
          </div>

          <div className="grid gap-4">
            {links.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="rounded-2xl border border-white/10 bg-slate-950/60 p-5 transition hover:border-blue-400/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-1 text-blue-400">
                      <Icon />
                    </span>
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                        {link.label}
                      </p>
                      <p className="mt-2 text-base text-white">{link.value}</p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
