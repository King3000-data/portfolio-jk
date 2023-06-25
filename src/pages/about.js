import AnimatedText from "@/components/AnimatedText";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Layout from "@/components/Layout";
import Skills from "@/components/Skills";
import TransitionEffect from "@/components/TransitionEffect";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import Head from "next/head";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import profilePic from "../../public/images/profile/My project-1.jpg";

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
    springValue.on("change", (latest) => {
      if (ref.current && latest.toFixed(0) <= value) {
        ref.current.textContent = latest.toFixed(0);
      }
    });
  }, [springValue, value]);

  return <span ref={ref}></span>;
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
          <AnimatedText
            text="Insight Drives Innovation!"
            className="mb-16 !leading-tight lg:!text-7xl sm:!text-6xl xs:!text-4xl sm:mb-8"
          />
          <div className="grid w-full grid-cols-8 gap-16 sm:gap-8">
            <div className="col-span-3 flex flex-col items-start justify-start xl:col-span-4 md:order-2 md:col-span-8">
              <h2 className="mb-4 text-lg font-bold uppercase text-dark/75 dark:text-light/75">
                Biography
              </h2>
              <p className="font-medium">
                Hello,
              </p>
                 
              <p className="my-4 font-medium">
                I am Jared King, an accomplished data analyst and a proud graduate of Lamar University, 
                where I earned a Bachelor&apos;s degree in Management Information Systems (MIS).
                My educational journey enriched my knowledge in areas like Statistics, 
                Database Management, Business Analysis, and Data Science, and was distinguished by 
                my inclusion in both the Dean&apos;s and President&apos;s list, culminating in my graduation 
                with high honors: Magna cum Laude. My thirst for knowledge led me back to 
                Lamar University, where I am currently advancing my education with a 
                Master&apos;s Degree in Management Information Systems.
              </p>

              <p className="my-4 font-medium">
                At Lamar University, I partook in various projects, including an engaging data 
                analysis project using Tableau. This project tasked me with collating, analyzing, and 
                transforming complex data sets into visual tools that can easily be interpreted to 
                facilitate informed decision-making. Another notable achievement was conducting an 
                Exploratory Data Analysis (EDA) focused on data regression for a personal project. 
                This endeavor not only strengthened my grasp on regression models but also honed my 
                skills in detecting patterns, relationships, and outliers in large data sets.
              </p>

              <p className="my-4 font-medium">
                In addition to my love for data analysis, I am an avid reader and writer. 
                I particularly enjoy the joys and challenges of raising my children, and I find great 
                fulfillment in creating things for them. I recently used Python to develop a game for 
                them — a simple yet captivating adventure featuring a shark hunting for fish. My plan 
                is to convert this game into an app with an intuitive user interface, eliminating the 
                need for a keyboard. Looking ahead, I intend to build more interactive programs to make 
                their learning of subjects like math fun and engaging. By doing this, I aim to have 
                control over tailoring their educational experiences to fit their individual needs. 
                I am always keen on spending time learning new things, which fuels my innovation.
              </p>

              <p className="my-4 font-medium">
                Another significant aspect of my life has been my honorable service in the 
                United States Navy. This experience was invaluable, shaping my professional 
                capabilities. It refined my problem-solving skills and fostered a strong ability to 
                work effectively within a team, even under challenging conditions.
              </p>

              <p className="my-4 font-medium">
                As I earnestly transition into the professional realm, I bring with me a passion for 
                data analytics, reinforced by a solid foundation in SQL, Python, and various data 
                management platforms. My goal is to leverage data as a strategic tool, driving impactful 
                business decisions, and providing value through proficient use of both novel and 
                established systems.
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
