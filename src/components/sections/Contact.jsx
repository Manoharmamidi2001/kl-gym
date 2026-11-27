"use client";

import { motion } from "framer-motion";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import EnquiryForm from "@/components/ui/EnquiryForm";
import SectionHeading from "@/components/ui/SectionHeading";
import { contact } from "@/data/gymData";
import { fadeUp, stagger, viewport } from "@/lib/animations";

const TBA = "To be added";

function Row({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-4">
      <Icon className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-silver">
          {label}
        </p>
        <div className="mt-1 text-white">{children}</div>
      </div>
    </div>
  );
}

export default function Contact() {
  const { address, phone, whatsappNumber, email, hours, mapEmbedUrl, socials } =
    contact;
  const socialList = Object.entries(socials).filter(([, url]) => url);

  return (
    <section id="contact" className="bg-ink-2 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Contact & Location"
            lines={["Your fitness", "journey starts {{here.}}"]}
          />
          <motion.ul
            variants={stagger(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="mt-10 space-y-6"
          >
            <motion.li variants={fadeUp}>
              <Row icon={MapPin} label="Address">
                {address ?? <span className="text-muted">{TBA}</span>}
              </Row>
            </motion.li>
            <motion.li variants={fadeUp}>
              <Row icon={Phone} label="Phone">
                {phone ? (
                  <a
                    href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                    className="hover:text-gold"
                  >
                    {phone}
                  </a>
                ) : (
                  <span className="text-muted">{TBA}</span>
                )}
              </Row>
            </motion.li>
            <motion.li variants={fadeUp}>
              <Row icon={MessageCircle} label="WhatsApp">
                {whatsappNumber ? (
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold"
                  >
                    Chat on WhatsApp
                  </a>
                ) : (
                  <span className="text-muted">{TBA}</span>
                )}
              </Row>
            </motion.li>
            {email && (
              <motion.li variants={fadeUp}>
                <Row icon={Mail} label="Email">
                  <a href={`mailto:${email}`} className="hover:text-gold">
                    {email}
                  </a>
                </Row>
              </motion.li>
            )}
            <motion.li variants={fadeUp}>
              <Row icon={Clock} label="Opening Hours">
                {hours ? (
                  <dl className="space-y-1">
                    {hours.map((h) => (
                      <div key={h.days} className="flex gap-4">
                        <dt className="min-w-24 text-soft">{h.days}</dt>
                        <dd>{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <span className="text-muted">{TBA}</span>
                )}
              </Row>
            </motion.li>
          </motion.ul>

          {socialList.length > 0 && (
            <ul className="mt-8 flex gap-4">
              {socialList.map(([name, url]) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm uppercase tracking-widest text-gold hover:text-gold-light"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          )}

          {mapEmbedUrl && (
            <iframe
              title="KL FITNESS location map"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-8 h-64 w-full border border-line grayscale"
            />
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.6 }}
          className="glass h-fit bg-black/50 p-6 sm:p-10"
        >
          <p className="mb-6 text-xs text-soft">
            Fields marked <span className="text-gold">*</span> are required.
          </p>
          <EnquiryForm />
        </motion.div>
      </div>
    </section>
  );
}
