import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import LiIcon from './LiIcon';

const CourseDetails = ({ course }) => (
  <li className="my-4 first:mt-0 last:mb-0 w-full mx-auto flex flex-col items-start justify-between md:w-full ml-8">
    <p className="font-bold text-xl sm:text-lg xs:text-md text-blue-900">
      {course.courseName}
    </p>
    <p className="font-medium w-full md:text-sm text-blue-300">
      {course.courseInfo}
    </p>
  </li>
);

const Details = ({ type, time, place, info }) => {
  const ref = useRef(null);
  return (
    <li
      ref={ref}
      className="my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-center justify-between md:w-[80%]"
    >
      <LiIcon reference={ref} />
      <motion.div
        initial={{ y: 50 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        <h3 className="capitalize font-bold text-2xl sm:text-xl xs:text-lg">
          {type}
        </h3>
        <span className="capitalize font-medium text-dark/75 dark:text-light/75 xs:text-sm">
          {time} | {place}
        </span>
        <p className="font-medium w-full md:text-sm">{info}</p>
      </motion.div>
    </li>
  );
};

const Education = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center start'],
  });

  const courses = [
    {
      courseName: 'Business Statistics',
      courseInfo:
        'BUAL 2305 UG - Provides foundation knowledge in statistical methods that are often used in data analysis.',
    },
    {
      courseName: 'Business Analysis II',
      courseInfo:
        'BUAL 3320 UG - Likely provides further statistical analysis tools, as well as ways to apply these tools in a business context.',
    },
    {
      courseName: 'Data Analytics in Business',
      courseInfo:
        'BUAL 3330 UG - Specifically focused on applying data analysis in a business context, likely touching on tools and techniques like SQL, Python, R, and data visualization.',
    },
    {
      courseName: 'Principles of MIS',
      courseInfo:
        'MISY 3310 UG - Offers a general overview of Management Information Systems, including the collection, classification, storage, and analysis of data.',
    },
    {
      courseName: 'IS Infrastructure',
      courseInfo:
        'MISY 3340 UG - Gives knowledge about the infrastructure that stores and manages data, which is crucial to understanding how data is collected and where it comes from.',
    },
    {
      courseName: 'Fund of Software Development',
      courseInfo:
        'MISY 3360 UG - Although more focused on software development, this kind of course often includes aspects related to data management and processing.',
    },
    {
      courseName: 'IS Analysis and Design',
      courseInfo:
        'MISY 3370 UG - Likely includes elements of data modeling, a crucial aspect of designing effective data analytics processes.',
    },
    {
      courseName: 'Business Intelligence & Analytics',
      courseInfo:
        'MISY 4340 UG - Business Intelligence and Data Analytics are closely related fields, and this course likely covers methods for deriving insights from data.',
    },
    {
      courseName: 'ERP Overview',
      courseInfo:
        'MISY 4370 UG - ERP systems often include a significant amount of data, so understanding these systems can be helpful for a data analyst.',
    },
  ];

  const mastersCourses = [
    {
      courseName: 'Supply Chain Management',
      courseInfo:
        'MGMT 5370 GR - An in-depth exploration of the management of the flow of goods and services, involving the movement and storage of raw materials, work-in-process inventory, and finished goods from point of origin to point of consumption.',
    },
    {
      courseName: 'Healthcare Information Systems',
      courseInfo:
        'MISY 5330 GR - Examines the use of information systems in healthcare organizations. The course emphasizes the key components and issues of health information systems, the different types of health information systems, and the impact of the internet and emerging technologies on healthcare services.',
    },
    {
      courseName: 'Information Assurance and Security',
      courseInfo:
        'MISY 5320 GR - A study of the concepts, principles, and practices of information assurance and security. The course focuses on protecting the availability, integrity, and confidentiality of information.',
    },
    {
      courseName: 'Cybersecurity Management',
      courseInfo:
        'MISY 5325 GR - Focuses on managing the cybersecurity function in organizations. It covers risk management, compliance, and governance from a cybersecurity perspective.',
    },
    {
      courseName: 'ERP Overview',
      courseInfo:
        'MISY 5340 GR - Provides an overview of Enterprise Resource Planning (ERP) systems and their role in organizations. The course covers the key components of ERP systems, the process of selecting and implementing ERP systems, and the impact of ERP systems on business processes.',
    },
  ];

  return (
    <div id="education" className="my-64 relative">
      <h2 className="font-bold text-8xl mb-32 w-full text-center md:text-6xl xs:text-4xl md:mb-16">
        Education
      </h2>

      <div ref={ref} className="w-[75%] mx-auto relative lg:w-[90%] md:w-full">
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute left-9 top-0 w-[4px] h-full bg-dark origin-top dark:bg-light
          md:w-[2px] md:left-[30px] xs:left-[20px] dark:bg-primaryDark dark:shadow-3xl"
        />

        <ul className="w-full flex flex-col items-start justify-between ml-4 xs:ml-2">
          <Details
            type="Bachelor of Business Administration in Management Information Systems"
            time="May 31st, 2020- May 10th, 2023"
            place="Lamar University (LU)"
            info="Relevant courses:"
          />

          {courses.map((course, i) => (
            <CourseDetails key={i} course={course} />
          ))}

          <Details
            type="Master of Science in Management Information Systems"
            time="May 31st, 2023- Ongoing"
            place="Lamar University (LU)"
            info="Relevant courses:"
          />

          {mastersCourses.map((course, i) => (
            <CourseDetails key={i} course={course} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Education;
