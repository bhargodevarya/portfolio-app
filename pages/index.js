import Head from "next/head";
import axios from "axios";
import Hero from "../component/Hero";
import About from "../component/About";
import Experience from "../component/Experience";
import TechStack from "../component/TechStack";
import Contact from "../component/Contact";
import { portfolios } from "../data/portfolioData";

const Home = ({ portfolioData, techData }) => {
  return (
    <>
      <Head>
        <title>Bhargodev Arya | Portfolio</title>
        <meta
          name="description"
          content="Portfolio of Bhargodev Arya - Full Stack Developer specializing in backend, frontend, cloud, and DevOps solutions."
        />
      </Head>
      <Hero />
      <About />
      <Experience portfolioData={portfolioData} />
      <TechStack techData={techData} />
      <Contact />
    </>
  );
};

export async function getStaticProps() {
  let portfolioData = portfolios.portfolio;
  let techData = [];

  try {
    const portfolioRes = await axios.get(
      "https://n4rd4luy03.execute-api.us-east-1.amazonaws.com/Dev/portfolio"
    );
    const parsedPortfolio = JSON.parse(portfolioRes.data.body);
    portfolioData = parsedPortfolio.portfolio;
  } catch {
    // fall back to local portfolioData
  }

  try {
    const techRes = await axios.get(
      "https://n4rd4luy03.execute-api.us-east-1.amazonaws.com/Dev/buildstack"
    );
    const parsedTech = JSON.parse(techRes.data.body);
    techData = parsedTech.technologies || [];
  } catch {
    // fall back to empty array
  }

  return {
    props: {
      portfolioData,
      techData,
    },
    revalidate: 3600,
  };
}

export default Home;
