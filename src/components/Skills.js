import React from 'react';
import { motion } from 'framer-motion';

const Skill = ({ name, x, y }) => {
  return (
    <motion.div
      className="flex items-center justify-center rounded-full font-semibold bg-dark text-light
              py-3 px-6 shadow-dark cursor-pointer absolute dark:text-dark dark:bg-light
              lg:py-2 lg:px-4 md:text-sm md:py-1.5 md:px-3 xs:bg-transparent xs:dark:bg-transparent
              xs:text-dark xs:dark:text-light xs:font-bold
              "
      whileHover={{ scale: 1.05 }}
      initial={{ x: 0, y: 0 }}
      whileInView={{ x: x, y: y, transition: { duration: 1.5 } }}
      viewport={{ once: true }}
    >
      {name}
    </motion.div>
  );
};

const Skills = () => {
  return (
    <>
      <h2
        id="skills"
        className="font-bold text-8xl mt-64 w-full text-center md:text-6xl md:mt-32"
      >
        Skills
      </h2>
      <div
        className="w-full h-screen relative flex items-center justify-center rounded-full bg-circularLight dark:bg-circularDark
      lg:h-[80vh] sm:h-[60vh] xs:h-[50vh]
      lg:bg-circularLightLg lg:dark:bg-circularDarkLg
      md:bg-circularLightMd md:dark:bg-circularDarkMd
      sm:bg-circularLightSm sm:dark:bg-circularDarkSm
      "
      >
        <motion.div
          className="flex items-center justify-center rounded-full font-semibold bg-dark text-light
              p-8 shadow-dark cursor-pointer dark:text-dark dark:bg-light lg:p-6 md:p-4 xs:text-xs xs:p-2
              "
          whileHover={{ scale: 1.05 }}
        >
          Data Analytics
        </motion.div>

        <Skill name="Statistical Analysis" x="-20vw" y="2vw" />

        <Skill name="SAP 4/HANA" x="-5vw" y="-10vw" />
        <Skill name="Programming Languages" x="20vw" y="6vw" />
        <Skill name="Tableau" x="0vw" y="12vw" />
        <Skill name="NextJS" x="-20vw" y="-12vw" />
        <Skill name="Microsoft Excel" x="15vw" y="-12vw" />
        <Skill name="Data Cleaning and Preprocessing" x="-27vw" y="-5vw" />
        <Skill name="Database Management" x="32vw" y="-5vw" />
        <Skill name="Power BI" x="0vw" y="-20vw" />
        <Skill name="SAS Visual Analytics" x="-25vw" y="18vw" />
        <Skill name="Tailwind CSS" x="28vw" y="12vw" />
        <Skill name="Machine Learning" x="10vw" y="18vw" />
        <Skill name="Data Warehousing" x="28vw" y="-18vw" />
        <Skill name="Predictive Modeling" x="-28vw" y="-18vw" />
        <Skill name="Data Mining" x="-33vw" y="10vw" />
        <Skill name="Project Management" x="0vw" y="25vw" />
      </div>
    </>
  );
};

export default Skills;
