import AnimatedText from '@/components/AnimatedText';
import Layout from '@/components/Layout';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import project5 from '../../public/images/projects/Store image.jpg';
import project4 from '../../public/images/projects/Dashboard demo.jpg';
import project3 from '../../public/images/projects/RFM 3D Picture.jpg';
import project1 from '../../public/images/projects/tableau-dashboard-cover-image.jpg';
import project2 from '../../public/images/projects/Covid-19.png';
import { motion } from 'framer-motion';
import TransitionEffect from '@/components/TransitionEffect';
import { LinkArrow } from '@/components/Icons';
import githubIcon from '../../public/images/svgs/github.svg';

const FramerImage = ({
  src,
  alt,
  link,
  whileHover,
  transition,
  priority,
  sizes,
}) => {
  const ImageComponent = (
    <Image
      src={src}
      alt={alt}
      className="object-cover max-w-lg max-h-lg h-auto"
      whileHover={whileHover}
      transition={transition}
      priority={priority}
      sizes={sizes}
    />
  );
  return link ? (
    <Link href={link} target="_blank">
      {ImageComponent}
    </Link>
  ) : (
    ImageComponent
  );
};

const FeaturedProject = ({
  dataTestId,
  id,
  type,
  title,
  summary,
  img,
  link,
  pdfLink,
  websiteLink,
  githubLink,
  imageLinkType,
}) => (
  <article
    className="w-full lg:w-full flex flex-col items-center justify-between relative rounded-br-2xl rounded-3xl border border-solid border-dark bg-light shadow-2xl p-4 lg:p-8 dark:bg-dark dark:border-light lg:flex-col lg:p-8 xs:rounded-2xl xs:rounded-br-3xl xs:p-4"
    data-testid={dataTestId}
  >
    <div className="absolute top-0 -right-3 -z-10 w-[101%] h-[103%] rounded-[2.5rem] bg-dark dark:bg-light rounded-br-3xl xs:-right-2 sm:h-[102%] xs:w-full xs:rounded-[1.5rem]" />

    {githubLink && (
      <Link
        href={githubLink}
        target="_blank"
        className="absolute top-2 right-2 flex items-center bg-lime-500 rounded-full p-2"
        title="Click for Git Hub Repository"
      >
        <Image src={githubIcon} alt="Github" width={40} height={40} />
      </Link>
    )}
    <div className="flex-grow flex-shrink flex flex-col items-start justify-between pl-6 lg:w-full lg:pl-0 lg:pt-6">
      <span className="text-primary font-medium text-xl dark:text-primaryDark xs:text-base">
        {type}
      </span>
      {link ? (
        <Link
          href={link}
          target="_blank"
          className="hover:underline underline-offset-2"
        >
          <h2 className="my-2 w-full text-left text-4xl font-bold dark:text-light lg:text-3xl xs:text-2xl">
            {title}
          </h2>
        </Link>
      ) : (
        <h2 className="my-2 w-full text-left text-4xl font-bold dark:text-light lg:text-3xl xs:text-2xl">
          {title}
        </h2>
      )}
      <p className="my-2 font-medium text-dark dark:text-light sm:text-sm">
        {summary}
      </p>
      <div className="w-full mt-2 flex items-center justify-center">
        {pdfLink && (
          <Link
            href={pdfLink}
            target="_blank"
            className="rounded-lg bg-dark text-light p-1 px-3 text-lg font-semibold dark:bg-light dark:text-dark sm:px-2 sm:text-base mt-2 sm:mt-0 sm:ml-2 sm:mr-1"
          >
            Visit Project Analysis
          </Link>
        )}
        {link && (
          <Link
            href={link}
            target="_blank"
            className="rounded-lg bg-dark text-light p-1 px-3 text-lg font-semibold dark:bg-light dark:text-dark sm:px-2 sm:text-base mt-2 sm:mt-0 sm:ml-2 sm:mr-1"
          >
            Visit Visualization Dashboard
          </Link>
        )}
        {websiteLink && (
          <Link
            href={websiteLink}
            target="_blank"
            className="rounded-lg bg-dark text-light p-1 px-3 text-lg font-semibold dark:bg-light dark:text-dark sm:px-2 sm:text-base mt-2 sm:mt-0 sm:ml-2 sm:mr-1"
          >
            Visit Website
          </Link>
        )}
      </div>
    </div>
    <div
      className="w-full flex items-center justify-center overflow-hidden rounded-lg lg:w-full cursor-pointer"
      onClick={() => {
        const linkToUse =
          imageLinkType === 'github'
            ? githubLink
            : imageLinkType === 'websiteLink'
            ? websiteLink // Updated this line
            : imageLinkType === 'pdf'
            ? pdfLink
            : link;

        // Debugging lines
        console.log('imageLinkType:', imageLinkType);
        console.log('githubLink:', githubLink);
        console.log('websiteLink:', websiteLink);
        console.log('pdfLink:', pdfLink);
        console.log('link:', link);
        console.log('linkToUse:', linkToUse);

        if (linkToUse) {
          window.open(linkToUse, '_blank');
        }
      }}
    >
      <FramerImage
        src={img}
        alt={title}
        className="object-cover max-w-lg max-h-lg h-auto"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
        priority
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
      />
    </div>
  </article>
);

const CombinedProjects = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article
      className="w-full lg:w-full flex flex-col items-center justify-between relative rounded-br-2xl rounded-3xl border border-solid border-dark bg-light shadow-2xl p-4 lg:p-8 dark:bg-dark dark:border-light lg:flex-col lg:p-8 xs:rounded-2xl xs:rounded-br-3xl xs:p-4"
      data-testid="combined-projects"
    >
      <div className="absolute top-0 -right-3 -z-10 w-[101%] h-[103%] rounded-[2.5rem] bg-dark dark:bg-light rounded-br-3xl xs:-right-2 sm:h-[102%] xs:w-full xs:rounded-[1.5rem]" />
      <div className="flex-grow flex-shrink flex flex-col items-start justify-between pl-6 lg:w-full lg:pl-0 lg:pt-6">
        <span className="text-primary font-medium text-xl dark:text-primaryDark xs:text-base">
          Full Stack E-Commerce Platform with Integrated Dashboard & CMS
        </span>
        <button onClick={() => setIsOpen(!isOpen)} className="mb-4">
          {isOpen ? 'Hide Description' : 'Show Description'}
        </button>

        {isOpen && (
          <div>
            <h4 className="text-xl font-bold mb-4">Overview</h4>
            <p className="mb-6">
              This is a Full Stack E-Commerce project that provides a
              comprehensive solution, featuring a rich Dashboard and CMS. The
              system is engineered with the latest technology stack including
              Next.js 13, React, Tailwind CSS, Prisma, and MySQL.
            </p>

            <h4 className="text-xl font-bold">Demo Experience</h4>
            <p className="mb-6">
              Stripe Testing Cards are utilized to simulate real-world checkout
              experiences for a more immersive demo.
            </p>

            <h4 className="text-xl font-bold">Key Highlights</h4>
            <ul>
              <li>
                <strong>Initial Setup</strong>
                <ul>
                  <li className="mb-6">
                    Admin Dashboard Requirement: A preliminary setup of the
                    admin dashboard is essential for system access.
                  </li>
                </ul>
              </li>
              <li className="mb-6">
                <strong>Dashboard & CMS</strong>
                <ul>
                  <li>
                    User-Friendly Interface: Shadcn UI is employed to create a
                    visually appealing and intuitive dashboard.
                  </li>
                  <li>
                    Multi-Functional: Functions as the nerve center of the
                    system, acting as CMS, admin interface, and API endpoint.
                  </li>
                </ul>
              </li>
              <li className="mb-6">
                <strong>Multi-Vendor Capability</strong>
                <ul>
                  <li>
                    Holistic Vendor Management: Manage diverse vendors like
                    &quot;Shoe Store,&quot; &quot;Laptop Store,&quot; and more
                    via a single CMS.
                  </li>
                  <li>
                    API Automation: Autogenerated API routes are provided for
                    each vendor.
                  </li>
                </ul>
              </li>
              <li className="mb-6">
                <strong>Product Lifecycle</strong>
                <ul>
                  <li>
                    CRUD Capabilities: Streamlined operations for creating,
                    modifying, and deleting products and categories.
                  </li>
                  <li>
                    Flexible Media Management: Allows multiple images to be
                    uploaded for a single product, with easy adjustments.
                  </li>
                </ul>
              </li>
              <li className="mb-6">
                <strong>Search & Filters</strong>
                <ul>
                  <li>
                    Customizable Filters: Implement filters based on attributes
                    like &quot;Color&quot; and &quot;Size.&quot;
                  </li>
                  <li>
                    Robust Search: Comprehensive search functionality, complete
                    with pagination.
                  </li>
                </ul>
              </li>
              <li className="mb-6">
                <strong>Billboards</strong>
                <ul>
                  <li>
                    Dynamic Content: Ability to manage eye-catching billboards
                    for top-of-the-page displays.
                  </li>
                  <li>
                    Flexibility in Attachment: Billboards can be linked to
                    specific categories or utilized independently.
                  </li>
                </ul>
              </li>
              <li className="mb-6">
                <strong>Promotions & Analytics</strong>
                <ul>
                  <li>
                    Spotlight Products: &quot;Featured&quot; products can be
                    highlighted on the homepage.
                  </li>
                  <li>
                    Insightful Reporting: Monitor key metrics like orders,
                    sales, and revenue through intuitive charts.
                  </li>
                </ul>
              </li>
              <li className="mb-6">
                <strong>Security & Transactions</strong>
                <ul>
                  <li>
                    Solid Authentication: Utilizes Clerk for secure access.
                  </li>
                  <li>
                    Stripe-Enabled Checkout: Robust order handling is backed by
                    Stripe checkout and webhooks.
                  </li>
                </ul>
              </li>
            </ul>

            <h4 className="text-xl font-bold">Technology Stack</h4>
            <ul className="mb-6">
              <li>Next.js 13</li>
              <li>React</li>
              <li>Tailwind CSS</li>
              <li>Prisma</li>
              <li>MySQL</li>
              <li>Stripe</li>
              <li>Clerk</li>
              <li>PlanetScale</li>
            </ul>

            <h4 className="text-xl font-bold">Prerequisites</h4>
            <ul className="mb-6">
              <li>Node v14.x</li>
              <li>
                Basic knowledge of Next.js, React, and MySQL is advantageous.
              </li>
            </ul>

            <h4 className="text-xl font-bold">Final Thoughts</h4>
            <p className="mb-6">
              This solution is a game-changer for businesses, enabling them to
              manage diverse vendors, products, and analytics—all under one
              roof.
            </p>
          </div>
        )}
        <div className="flex flex-col justify-between w-full">
          <div className="w-full mb-4">
            <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
            <FeaturedProject
              type=""
              summary=""
              img={project4}
              websiteLink="https://ecommerce-admin-project.vercel.app/"
              pdfLink=""
              githubLink="https://github.com/King3000-data/ecommerce-admin.git"
              imageLinkType="websiteLink" // specify which link the image should be associated with
              data-testid="admin-dashboard-featured-project" // Adding test ID
            />
          </div>
          <div className="w-full">
            <h2 className="text-2xl font-bold mb-4">Store</h2>
            <FeaturedProject
              type=""
              summary=""
              img={project5}
              websiteLink="https://ecommerce-store-jk.vercel.app/"
              pdfLink=""
              githubLink="https://github.com/King3000-data/ecommerce-store.git"
              imageLinkType="websiteLink" // specify which link the image should be associated with
              data-testid="store-featured-project" // Adding test ID
            />
          </div>
        </div>
      </div>
    </article>
  );
};

const projects = () => {
  return (
    <>
      <Head>
        <title>Jared King Portfolio | Projects Page</title>
        <meta name="description" content="" />
      </Head>
      <TransitionEffect />
      <main className="w-full mb-16 flex flex-col items-center justify-center dark:text-light">
        <Layout className="pt-16">
          <AnimatedText
            text="Welcome to the Projects Page!"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl 2xl:text-8xl"
          />
          <div className="w-full flex flex-col items-center justify-center lg:w-full lg:text-center mx-auto">
            <p className="my-4 text-base font-medium text-center md:text-sm sm:text-xs">
              Visit or download Project Analysis, Visualization Dashboard, and
              the Git Hub Repository.
            </p>
            <p className="my-4 text-base font-medium text-center md:text-sm sm:text-xs">
              ***More project and website updates coming soon.***
            </p>
            <div className="grid grid-cols-12 gap-24 gap-y-32 xl:gap-x-16 lg:gap-x-8 md:gap-y-24 md:gap-x-8 xs:gap-x-4">
              <div className="col-span-12 md:col-span-12">
                <CombinedProjects />
              </div>

              <div className="col-span-12 md:col-span-12">
                <FeaturedProject
                  id="rfm-project"
                  type="Business Analysis"
                  title="RFM Customer Segmentation Model"
                  summary="Recency, Frequency, and Monetary Value (RFM) Analysis with Python. All visualizations done with Python."
                  img={project3}
                  link=""
                  pdfLink="/RFM Customer Segmentation Model.pdf"
                  githubLink="https://github.com/King3000-data/RFM-Customer-Segmentation-Model.git"
                />
              </div>
              <div className="col-span-12 md:col-span-12">
                <FeaturedProject
                  id="covid-project"
                  type="Data Analysis 1"
                  title="COVID-19 Data Visualization"
                  summary="Data visualization of COVID-19 cases using Excel, Python, and Tableau."
                  img={project2}
                  link="https://public.tableau.com/views/ExploringVariationsinCOVID-19MortalityAnAnalysisofUnderlyingConditionsandAgeGroups/ExploringVariationsinCOVID-19MortalityAnAnalysisofUnderlyingConditionsandAgeGroups?:language=en-US&:display_count=n&:origin=viz_share_link"
                  pdfLink="/Exploring Variations in COVID.pdf"
                  githubLink="https://github.com/King3000-data/Exploring-Variations-in-COVID-19-Project.git"
                />
              </div>
              <div className="col-span-12 md:col-span-12">
                <FeaturedProject
                  id="tableau-project"
                  type="Data Analysis 2"
                  title="Tableau Data Visualization"
                  summary="Data visualization with Tableau. Data sourced in csv format through Excel."
                  img={project1}
                  link="https://public.tableau.com/shared/6GBSDRTMG?:display_count=n&:origin=viz_share_link"
                  pdfLink="/Analysis of Death Data in the United States from 1999 to 2016.pdf"
                  githubLink=""
                />
              </div>
            </div>
          </div>
        </Layout>
      </main>
    </>
  );
};

export default projects;
