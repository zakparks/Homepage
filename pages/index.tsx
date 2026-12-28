import { NextPage } from "next";
import Head from "next/head";
import styles from "../styles/Home.module.css";
import JobCard from "../components/jobCard";
import Job from "../models/Job";
import jobsData from "../data/jobs.json";

const jobs: Job[] = jobsData;

const Home: NextPage = () => {
  return (
    <div className={styles.container}>
      <Head>
        <title>Zachary Parks</title>
        <meta name="description" content="Portfolio, resume, and information for Zachary Parks, a Pittsburgh, PA based developer." />
      </Head>
      <main className={styles.main}>
        <div className={styles.intro}>
          <div className={styles.headerRow}>
            <h1 className={styles.title}>
              Zachary Parks -<br /> Full-Stack Developer
            </h1>
          </div>

          <hr className={styles.hr} />
        </div>

        <div className={styles.content}>
          {jobs.map((job) => (
            <JobCard key={job.company} job={job} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;
