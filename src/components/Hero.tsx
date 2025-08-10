"use client";
import React, { useState, useEffect } from "react";
import styles from "../assets/page.module.css";

export const Hero = () => {
  const fullText = "Referencias Universidad Distrital";
  const shortText = "RUD";
  
  const [displayText, setDisplayText] = useState(shortText);
  
  useEffect(() => {
    const timeout = setTimeout(() => {
      let index = 0;
      const interval = setInterval(() => {
        setDisplayText((prev) => {
          const next = fullText.substring(0, index + 1);
          index++;
          if (index === fullText.length) {
            clearInterval(interval);
          }
          return next;
        });
      }, 70); // velocidad del typing
    }, 1000); // espera inicial antes de empezar a escribir

    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className={styles.heroSection}>
      <img src="/logos-RUD.png" alt="Referencias UD" className={styles.heroLogo} />
      <h1 className={styles.heroTitle}>{displayText}</h1>
      <p className={styles.heroSubtitle}>
        Calificaciones y referencias de docentes de la Universidad Distrital
      </p>
    </section>
  );
};
