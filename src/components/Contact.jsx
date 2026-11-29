import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Phone, PartyPopper } from "lucide-react";
import Reveal from "./Reveal";

function validate(v) {
  const e = {};
  if (!v.owner.trim()) e.owner = "Your name is required.";
  if (!v.pet.trim()) e.pet = "Tell us your pet's name.";
  if (!/^\d{10}$/.test(v.phone.replace(/\D/g, ""))) e.phone = "Enter a valid 10-digit phone number.";
  return e;
}

const INFO = [
  { icon: MapPin, label: "Studio", value: "9 Garden Lane, Kochi, Kerala" },
  { icon: Clock, label: "Hours", value: "Tue–Sun, 9am–6pm" },
  { icon: Phone, label: "Call or WhatsApp", value: "+91 98765 43210" },
];

export default function Contact() {
  const [values, setValues] = useState({ owner: "", pet: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [done, setDone] = useState(false);

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const onBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  };
  const onSubmit = (e) => {
    e.preventDefault();
    const err = validate(values);
    setErrors(err);
    setTouched({ owner: true, pet: true, phone: true });
    if (Object.keys(err).length === 0) setDone(true);
  };

  const field = (n) =>
    `mt-1.5 w-full bg-white rounded-2xl px-4 py-3 text-sm outline-none border-2 shadow-sm transition-colors ${
      touched[n] && errors[n] ? "border-peachDeep" : "border-white focus:border-peach"
    }`;

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-5 md:px-8 grid md:grid-cols-12 gap-10 items-center">
        <Reveal className="md:col-span-5">
          <span className="inline-block font-display text-xs uppercase tracking-wider text-peachDeep bg-peach/15 px-3.5 py-1 rounded-full mb-3">
            Say hello
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">Book a Groom</h2>
          <p className="font-body text-sm text-plumSoft mb-8 leading-relaxed">
            Leave your details and we’ll reach out to confirm the best time slot for your furry friend.
          </p>

          <div className="flex flex-col gap-3.5">
            {INFO.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-lilac/70 border border-lilacDeep/60"
              >
                <span className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-peach shrink-0 shadow-sm">
                  <item.icon size={18} />
                </span>
                <div>
                  <p className="font-display text-xs text-plumSoft">{item.label}</p>
                  <p className="font-body font-bold text-sm text-plum">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-7">
          <div className="relative bg-gradient-to-br from-lilac via-lilac to-lilacDeep/70 border border-lilacDeep rounded-[2.25rem] p-7 sm:p-9 shadow-pastel">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <span className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mx-auto mb-4">
                    <PartyPopper size={32} className="text-peach" />
                  </span>
                  <h3 className="font-display font-semibold text-2xl mb-1.5">Woof, got it!</h3>
                  <p className="font-body text-sm text-plumSoft max-w-xs mx-auto">
                    We'll call {values.owner.split(" ")[0]} soon to book {values.pet}'s groom.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={onSubmit}
                  noValidate
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label htmlFor="owner" className="font-display text-sm text-plum">
                      Your name
                    </label>
                    <input
                      id="owner"
                      name="owner"
                      value={values.owner}
                      onChange={onChange}
                      onBlur={onBlur}
                      className={field("owner")}
                      placeholder="Anita Joseph"
                    />
                    {touched.owner && errors.owner && (
                      <p className="text-xs text-peachDeep font-semibold mt-1">{errors.owner}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="pet" className="font-display text-sm text-plum">
                      Pet's name &amp; breed
                    </label>
                    <input
                      id="pet"
                      name="pet"
                      value={values.pet}
                      onChange={onChange}
                      onBlur={onBlur}
                      className={field("pet")}
                      placeholder="Bruno, Labrador"
                    />
                    {touched.pet && errors.pet && (
                      <p className="text-xs text-peachDeep font-semibold mt-1">{errors.pet}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="font-display text-sm text-plum">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      value={values.phone}
                      onChange={onChange}
                      onBlur={onBlur}
                      className={field("phone")}
                      placeholder="98765 43210"
                    />
                    {touched.phone && errors.phone && (
                      <p className="text-xs text-peachDeep font-semibold mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="mt-2 font-display font-medium bg-plum text-white py-3.5 rounded-full shadow-md hover:bg-peach hover:shadow-glow transition-all"
                  >
                    Request a Slot
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}