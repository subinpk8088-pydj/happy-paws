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

  const field = (n) => `mt-1 w-full bg-lilac rounded-2xl px-4 py-3 text-sm outline-none border-2 transition-colors ${touched[n] && errors[n] ? "border-peachDeep" : "border-transparent focus:border-peach"}`;

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12">
        <Reveal>
          <p className="font-display text-peach mb-2">Say hello</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">Book a Groom</h2>
          <div className="flex flex-col gap-4 font-body text-sm text-plumSoft">
            <p className="flex items-start gap-3"><MapPin size={18} className="text-peach mt-0.5 shrink-0" />9 Garden Lane, Kochi, Kerala</p>
            <p className="flex items-start gap-3"><Clock size={18} className="text-peach mt-0.5 shrink-0" />Tue–Sun, 9am–6pm</p>
            <p className="flex items-start gap-3"><Phone size={18} className="text-peach mt-0.5 shrink-0" />+91 98765 43210</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="bg-lilacDeep/50 rounded-3xl p-7">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-8 text-center">
                  <PartyPopper size={40} className="mx-auto text-peach mb-3" />
                  <h3 className="font-display font-semibold text-xl mb-1">Woof, got it!</h3>
                  <p className="font-body text-sm text-plumSoft">We'll call {values.owner.split(" ")[0]} soon to book {values.pet}'s groom.</p>
                </motion.div>
              ) : (
                <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
                  <div>
                    <label htmlFor="owner" className="font-display text-sm">Your name</label>
                    <input id="owner" name="owner" value={values.owner} onChange={onChange} onBlur={onBlur} className={field("owner")} placeholder="Anita Joseph" />
                    {touched.owner && errors.owner && <p className="text-xs text-peachDeep mt-1">{errors.owner}</p>}
                  </div>
                  <div>
                    <label htmlFor="pet" className="font-display text-sm">Pet's name &amp; breed</label>
                    <input id="pet" name="pet" value={values.pet} onChange={onChange} onBlur={onBlur} className={field("pet")} placeholder="Bruno, Labrador" />
                    {touched.pet && errors.pet && <p className="text-xs text-peachDeep mt-1">{errors.pet}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="font-display text-sm">Phone</label>
                    <input id="phone" name="phone" value={values.phone} onChange={onChange} onBlur={onBlur} className={field("phone")} placeholder="98765 43210" />
                    {touched.phone && errors.phone && <p className="text-xs text-peachDeep mt-1">{errors.phone}</p>}
                  </div>
                  <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} type="submit" className="font-display font-medium bg-plum text-white py-3.5 rounded-full hover:bg-peach transition-colors">Request a Slot</motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
