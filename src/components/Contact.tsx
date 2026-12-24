"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type PointerEvent } from "react";
import { ui } from "@/content/ui";
import { usePointerEffects } from "@/lib/motion";
import { IconArrowRight, IconClock, IconMail, IconPhone, IconWhatsApp } from "./Icons";
import { RevealGroup, RevealItem } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useContent } from "./SiteProvider";
import WhatsAppButton from "./WhatsAppButton";
import styles from "./Contact.module.css";

/**
 * Finale: an inverted (ink) panel that grows to full size as it scrolls in.
 * Enquiry channels are cards that pop up on hover; a soft light follows the cursor.
 */
export default function Contact() {
  const { guide } = useContent();
  const { contact } = guide;
  const reduce = useReducedMotion();

  // Scroll-linked entrance: the panel scales from 92% to 100% as it reaches the viewport.
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: panelRef, offset: ["start end", "start 0.3"] });
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.92, 1]);

  // Cursor light: a blurred glow that trails the pointer (transform only).
  const pointer = usePointerEffects();
  const glowX = useSpring(useMotionValue(0), { stiffness: 120, damping: 20, mass: 0.8 });
  const glowY = useSpring(useMotionValue(0), { stiffness: 120, damping: 20, mass: 0.8 });
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointer) return;
    const r = e.currentTarget.getBoundingClientRect();
    glowX.set(e.clientX - r.left);
    glowY.set(e.clientY - r.top);
  };

  return (
    <section id="contact" className={`section ${styles.section}`} aria-labelledby="contact-title">
      <motion.div ref={panelRef} className={`ink ${styles.panel}`} style={{ scale }} onPointerMove={onMove}>
        {pointer && <motion.span className={styles.glow} aria-hidden style={{ x: glowX, y: glowY }} />}

        <div className={`container ${styles.layout}`}>
          <SectionHeading id="contact-title" kicker={ui.contact.kicker} title={ui.contact.title} intro={ui.contact.intro} className={styles.head}>
            {contact.responseTime && (
              <p className={styles.response}>
                <span className={styles.pulse} aria-hidden />
                <IconClock size={15} /> {contact.responseTime}
              </p>
            )}
          </SectionHeading>

          {/* Enquiry channels: WhatsApp leads, call and email follow. Each card pops on hover. */}
          <RevealGroup className={styles.cards} stagger={0.1}>
            <RevealItem className={`${styles.cell} ${styles.cellWide}`}>
              <WhatsAppButton className={`${styles.card} ${styles.cardWa}`} icon={false}>
                <span className={styles.badge} aria-hidden>
                  <IconWhatsApp size={26} />
                </span>
                <span className={styles.label}>{ui.contact.whatsapp}</span>
                <span className={styles.value}>{contact.phone}</span>
                <span className={styles.go}>
                  {ui.contact.cta} <IconArrowRight size={18} />
                </span>
              </WhatsAppButton>
            </RevealItem>

            <RevealItem className={styles.cell}>
              <a className={styles.card} href={`tel:${contact.phoneE164}`}>
                <span className={styles.badge} aria-hidden>
                  <IconPhone size={22} />
                </span>
                <span className={styles.label}>{ui.contact.call}</span>
                <span className={styles.value}>{contact.phone}</span>
                <IconArrowRight size={18} className={styles.corner} />
              </a>
            </RevealItem>

            <RevealItem className={styles.cell}>
              <a className={styles.card} href={`mailto:${contact.email}`}>
                <span className={styles.badge} aria-hidden>
                  <IconMail size={22} />
                </span>
                <span className={styles.label}>{ui.contact.email}</span>
                <span className={styles.value}>{contact.email}</span>
                <IconArrowRight size={18} className={styles.corner} />
              </a>
            </RevealItem>
          </RevealGroup>
        </div>
      </motion.div>
    </section>
  );
}
