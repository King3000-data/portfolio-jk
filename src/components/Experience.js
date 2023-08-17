import React from 'react';
import { motion } from 'framer-motion';
import LiIcon from './LiIcon';

const Details = ({ position, company, companyLink, time, address, work }) => (
  <li className="my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-center justify-between md:w-[80%]">
    <LiIcon />
    <motion.div
      initial={{ y: 50 }}
      whileInView={{ y: 0 }}
      transition={{ duration: 0.5, type: 'spring' }}
    >
      <h3 className="capitalize font-bold text-2xl sm:text-xl xs:text-lg">
        {position}&nbsp;
        <a
          href={companyLink}
          target="_blank"
          className="text-primary dark:text-primaryDark capitalize"
        >
          @{company}
        </a>
      </h3>
      <span className="capitalize font-medium text-dark/75 dark:text-light/75 xs:text-sm">
        {time} | {address}
      </span>
      {work.map((item, index) => (
        <div key={index} className="mb-4">
          <h4 className="font-bold">{item.header}</h4>
          <p className="font-medium w-full md:text-sm">{item.content}</p>
        </div>
      ))}
    </motion.div>
  </li>
);

const Experience = () => {
  return (
    <div id="experience" className="my-64 relative">
      <h2 className="font-bold text-8xl mb-32 w-full text-center md:text-6xl xs:text-4xl md:mb-16">
        Work Experience
      </h2>

      <Details
        position="Aviation Boatswain's Mate Fuel (ABF3)"
        company="United States Navy"
        companyLink="https://www.navy.com/careers/aviation-boatswains-mate-fuel"
        time="November 13th, 2014 to November 18th, 2018"
        address="Bremerton, WA"
        work={[
          {
            header: '',
            content:
              "As an Aviation Boatswain's Mate Fuels (ABF) Petty Officer Third Class, I served the United States Navy from November 13, 2014, to November 11, 2018. This role provided me with unique opportunities to exercise and develop data analytics skills in a high-stakes, real-world context.",
          },
          {
            header: '',
            content:
              'I was instrumental in the management and distribution of aircraft fuel reserves, handling calculations for an average of 175,000 pounds of fuel per flight operation. I successfully monitored and analyzed fuel pumping systems, effectively managing the distribution of thousands of gallons of fuel daily.',
          },
          {
            header: '',
            content:
              'My role also required meticulous safety and quality control, as I monitored over 500 fuel samples monthly for contamination. I ensured the compliance of these samples with stringent safety regulations, reflecting a commitment to the safety of both personnel and machinery.',
          },
          {
            header: '',
            content:
              'In addition to this, I was responsible for maintaining an inventory of over 2 million gallons of fuel, utilizing precise record-keeping and data analysis to prevent shortages and optimize resupply schedules.',
          },
          {
            header: '',
            content:
              'Throughout my service, I led and trained a team of 15 personnel, optimizing individual capabilities and overall team performance through keen data analysis. Additionally, I ensured the efficient functioning of fuel systems and equipment that facilitated the movement of over 10,000 gallons of fuel daily, by analyzing maintenance records and performance data.',
          },
          {
            header: '',
            content:
              'My service period was marked by meritorious promotion to Petty Officer Third Class (ABF3), a testament to my dedication, leadership, and analytical prowess. This hands-on experience honed my analytical skills, preparing me for a successful transition into a data-centric role.',
          },
        ]}
      />

      <Details
        position="Business Analyst Consultant"
        company="Invert Coffee"
        time="February 2023 to Present"
        address="Remote"
        work={[
          {
            header: 'Comprehensive Strategic Analysis:',
            content:
              'Under the vast umbrella of strategic evaluation, I steered the initiative to study the market from both a quantitative and qualitative standpoint. Through deep dives into consumer feedback, industry reports, and market trends, I pinpointed opportunities that set Invert apart in the highly competitive coffee sector.',
          },
          {
            header: 'Cost Efficiency Mastery:',
            content:
              'Employing sophisticated models in Excel, I undertook meticulous cost evaluations. By examining every facet from equipment procurement to operational overheads, I identified pivotal areas for cost reduction, ensuring Invert’s commitment to quality remained unaltered.',
          },
          {
            header: 'Data Management & Advanced Forecasting:',
            content:
              "With data at the forefront of decision-making, I harnessed Python to preprocess and cleanse vast datasets. Further, I developed an avant-garde predictive sales model using Power BI. This dynamic tool equipped Invert's leadership with the insights to make informed strategies, significantly enhancing revenue streams.",
          },
          {
            header: 'Operational Streamlining & Documentation:',
            content:
              'Operational efficiency is paramount in a startup. I initiated a comprehensive review of the business processes, leading to the re-engineering of certain workflows. Through detailed documentation, I ensured that every step, from procurement to customer interaction, was optimized for excellence.',
          },
          {
            header: 'Risk Management & Strategy:',
            content:
              'Navigating the uncertainties of the coffee market, I spearheaded risk assessment initiatives. This entailed the forecasting of market volatilities, competitor moves, and potential supply chain disruptions, enabling Invert to be well-prepared and resilient in the face of challenges.',
          },
          {
            header: 'Digital Strategy & Stakeholder Collaboration:',
            content:
              "Recognizing the significance of a strong digital footprint, I championed the digital transformation of Invert. Collaborating with developers, designers, and marketing teams, I played a central role in crafting Invert's online narrative, enhancing its visibility and customer engagement.",
          },
        ]}
      />

      <Details
        position="Business Analyst Consultant"
        company="Cappy Cuts"
        time="December 2022 to Present"
        address="Remote"
        work={[
          {
            header: 'Financial Analysis & Planning:',
            content:
              'In a service-oriented business like Cappy Cuts, financial acumen is key. Harnessing Excel, I delved into intricate financial data, analyzing cost structures and revenue streams. This rigorous assessment laid the groundwork for improved budgeting methods and foresight in financial planning.',
          },
          {
            header: 'Client Analytics & Data Visualization:',
            content:
              'Understanding clients is the cornerstone of a service industry. I utilized Power BI to dissect client data, creating vibrant and intuitive dashboards that presented key client demographics and preferences, thereby enabling the tailoring of services and marketing campaigns to cater to specific segments.',
          },
          {
            header: 'Data Governance & Actionable Insights:',
            content:
              'Data integrity is of utmost importance. Leveraging the capabilities of Python, I meticulously cleaned and structured vast customer feedback datasets. These refined datasets became the foundation for deriving insights that became instrumental in refining service offerings and enhancing customer satisfaction.',
          },
          {
            header: 'CRM Strategy & Change Management:',
            content:
              'Seeing the potential in integrated customer relationship management, I advised on and oversaw the integration of a CRM tool for Cappy Cuts. I was pivotal in the training and change management process, ensuring a smooth transition and maximizing the utility of the system for enhanced customer relations and streamlined service delivery.',
          },
        ]}
      />
    </div>
  );
};

export default Experience;
