import AnimatedText from '@/components/AnimatedText';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Layout from '@/components/Layout';
import Skills from '@/components/Skills';
import TransitionEffect from '@/components/TransitionEffect';
import { useInView, useMotionValue, useSpring } from 'framer-motion';
import Head from 'next/head';
import Image from 'next/image';
import React, { useEffect, useRef } from 'react';
import profilePic from '../../public/images/profile/My project-1.jpg';

const AnimatedNumbers = ({ value }) => {
  const ref = useRef(null);

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 3000 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on('change', (latest) => {
      if (ref.current && latest.toFixed(0) <= value) {
        ref.current.textContent = latest.toFixed(0);
      }
    });
  }, [springValue, value]);

  return <span ref={ref}></span>;
};

const SidebarMenu = () => {
  const OFFSET = 190;

  const scrollToRef = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - OFFSET;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      console.error(`Element with id ${id} not found.`);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="fixed top-20 left-4 p-4 flex flex-col items-center space-y-4 z-50 bg-white dark:bg-black shadow-md rounded-md">
      <button
        className="mb-2 hover:text-primary focus:outline-none"
        onClick={scrollToTop}
      >
        Top
      </button>
      <div className="flex space-x-6">
        <button
          className="hover:text-primary focus:outline-none"
          onClick={() => scrollToRef('biography')}
        >
          Biography
        </button>
        <button
          className="hover:text-primary focus:outline-none"
          onClick={() => scrollToRef('skills')}
        >
          Skills
        </button>
        <button
          className="hover:text-primary focus:outline-none"
          onClick={() => scrollToRef('experience')}
        >
          Experience
        </button>
        <button
          className="hover:text-primary focus:outline-none"
          onClick={() => scrollToRef('education')}
        >
          Education
        </button>
      </div>
    </div>
  );
};

const about = () => {
  return (
    <>
      <Head>
        <title>Jared King Portfolio | About Page</title>
        <meta name="description" content="" />
      </Head>
      <TransitionEffect />
      <main className="flex w-full flex-col items-center justify-center dark:text-light">
        <Layout className="pt-16">
          <SidebarMenu />
          <AnimatedText
            text="Insight Drives Innovation!"
            className="mb-16 mt-20 !leading-tight lg:!text-7xl sm:!text-6xl xs:!text-4xl sm:mb-8"
          />
          <div className="grid w-full grid-cols-8 gap-16 sm:gap-8">
            <div className="col-span-3 flex flex-col items-start justify-start xl:col-span-4 md:order-2 md:col-span-8">
              <h2
                id="biography"
                className="mb-4 text-lg font-bold uppercase text-dark/75 dark:text-light/75"
              >
                Biography
              </h2>
              <p className="font-medium">Greetings,</p>

              <p className="my-4 font-medium">
                I am Jared King, an established data analyst with an extensive
                academic background, holding a Bachelor&apos;s degree in
                Management Information Systems (MIS) from Lamar University. My
                educational journey has laid a solid foundation in key areas
                such as Statistics, Database Management, Business Analysis, and
                Data Science. I am proud of the accolades I have received during
                this time, which include being a consistent feature on both the
                Dean&apos;s and President&apos;s lists, and ultimately
                graduating Magna cum Laude. To further my expertise in the
                field, I am currently pursuing a Master of Science Degree in
                Management Information Systems at Lamar University.
              </p>

              <p className="my-4 font-medium">
                My time at Lamar University provided opportunities to engage in
                substantial projects that honed my skills in data analysis. One
                such undertaking involved using Tableau for an intricate data
                analysis project, where I was responsible for collating,
                analyzing, and transforming complex datasets into digestible
                visual tools, thereby facilitating informed decision-making.
                Another project that refined my abilities was an Exploratory
                Data Analysis (EDA) focusing on data regression. This project
                not only deepened my comprehension of regression models but also
                refined my knack for identifying patterns, relationships, and
                outliers in vast datasets.
              </p>

              <p className="my-4 font-medium">
                In my personal life, I apply my skills as a data analyst to
                create enriching experiences for my family. As a dedicated
                parent, I have harnessed Python programming to create
                interactive educational games for my children. This
                intermingling of my professional skills with my personal life
                underscores my commitment to continuous learning and innovation
                in data science.
              </p>

              <p className="my-4 font-medium">
                A significant aspect of my professional development has been my
                honorable service in the United States Navy. This formative
                experience honed my problem-solving skills and fostered
                resilience, enabling me to work effectively within a team, even
                under challenging conditions.
              </p>

              <p className="my-4 font-medium">
                As an accomplished data analyst, I am equipped with a solid
                foundation in SQL, Python, and various data management
                platforms. I step into the professional world with the goal of
                harnessing data as a strategic tool to inform impactful business
                decisions. I am committed to providing value by proficiently
                utilizing a mix of novel and established systems to achieve
                business objectives.
              </p>
            </div>

            <div
              className="col-span-3 relative h-max rounded-2xl border-2 border-solid border-dark
bg-light p-8 dark:bg-dark dark:border-light xl:col-span-4 md:order-1 md:col-span-8
"
            >
              <div className="absolute top-0 -right-3 -z-10 w-[102%] h-[103%] rounded-[2rem] bg-dark dark:bg-light" />
              <Image
                src={profilePic}
                alt="Jared King"
                className="w-full h-auto rounded-2xl"
                priority
                sizes="(max-width: 768px) 100vw,
              (max-width: 1200px) 50vw,
              33vw"
              />
            </div>

            <div className="col-span-2 flex flex-col items-end justify-between xl:col-span-8 xl:flex-row xl:items-center md:order-3">
              <div className="flex flex-col items-end justify-center xl:items-center">
                <span className="inline-block text-7xl font-bold md:text-6xl sm:text-5xl xs:text-4xl">
                  <AnimatedNumbers value={5} />+
                </span>
                <h2
                  className="text-xl font-medium capitalize text-dark/75 dark:text-light/75 xl:text-center md:text-lg sm:text-base
                xs:text-sm"
                >
                  Projects Completed
                </h2>
              </div>

              <div className="flex flex-col items-end justify-center xl:items-center">
                <span className="inline-block text-7xl font-bold md:text-6xl sm:text-5xl xs:text-4xl">
                  <AnimatedNumbers value={4} />+
                </span>
                <h2
                  className="text-xl font-medium capitalize text-dark/75 dark:text-light/75 xl:text-center md:text-lg sm:text-base
                xs:text-sm"
                >
                  Years of Experience
                </h2>
              </div>
            </div>
          </div>

          <Skills />
          <Experience />
          <Education />
        </Layout>
      </main>
    </>
  );
};

export default about;
export { AnimatedNumbers, SidebarMenu };
