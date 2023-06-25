import React, { useRef } from "react";
import {motion, useScroll } from "framer-motion"
import LiIcon from "./LiIcon";

const Details = ({ position, company, companyLink, time, address, work }) => {
  const ref = useRef(null);
  return (
    <li ref={ref} className="my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-center justify-between md:w-[80%]">
      <LiIcon reference={ref} />
      <motion.div initial={{ y: 50 }} whileInView={{ y: 0 }} transition={{ duration: 0.5, type: "spring" }}>
        <h3 className="capitalize font-bold text-2xl sm:text-xl xs:text-lg">
          {position}&nbsp;
          <a href={companyLink} target="_blank" className="text-primary dark:text-primaryDark capitalize">
            @{company}
          </a>
        </h3>
        <span className="capitalize font-medium text-dark/75 dark:text-light/75 xs:text-sm">
          {time} | {address}
        </span>
        {work.map((paragraph, index) => (
          <p key={index} className="font-medium w-full md:text-sm mb-4">{paragraph}</p>
        ))}
      </motion.div>
    </li>
  );
};


const Experience = () => {
  // ... remaining unchanged code ...

  return (
      <div className="my-64">
          {/* ... unchanged code ... */}

          <Details
              position="Aviation Boatswain's Mate Fuel (ABF3)"
              company="United States Navy"
              companyLink="https://www.navy.com/careers/aviation-boatswains-mate-fuel"
              time="November 13th, 2014 to November 18th, 2018"
              address="Bremerton, WA"
              work={[
                  "As an Aviation Boatswain's Mate Fuels (ABF) Petty Officer Third Class, I served the United States Navy from November 13, 2014, to November 11, 2018. This role provided me with unique opportunities to exercise and develop data analytics skills in a high-stakes, real-world context.",
                  // Add more paragraphs here as separate strings.
                  "I was instrumental in the management and distribution of aircraft fuel reserves, handling calculations for an average of 175,000 pounds of fuel per flight operation. I successfully monitored and analyzed fuel pumping systems, effectively managing the distribution of thousands of gallons of fuel daily.",
                  // ...
                  "My role also required meticulous safety and quality control, as I monitored over 500 fuel samples monthly for contamination. I ensured the compliance of these samples with stringent safety regulations, reflecting a commitment to the safety of both personnel and machinery.",
                  // ...
                  "In addition to this, I was responsible for maintaining an inventory of over 2 million gallons of fuel, utilizing precise record-keeping and data analysis to prevent shortages and optimize resupply schedules.",
                  // ...
                  "Throughout my service, I led and trained a team of 15 personnel, optimizing individual capabilities and overall team performance through keen data analysis. Additionally, I ensured the efficient functioning of fuel systems and equipment that facilitated the movement of over 10,000 gallons of fuel daily, by analyzing maintenance records and performance data.",
                  // ...
                  "My service period was marked by meritorious promotion to Petty Officer Third Class (ABF3), a testament to my dedication, leadership, and analytical prowess. This hands-on experience honed my analytical skills, preparing me for a successful transition into a data-centric role."

              ]}
          />
      </div>
  );
};


export default Experience;
