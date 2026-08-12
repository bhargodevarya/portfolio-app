import Head from "next/head";
import axios from "axios";
import Experience from "../component/Experience";
import { portfolios } from "../data/portfolioData";

const PortfolioPage = ({ portfolioData }) => {
  return (
    <>
      <Head>
        <title>Experience | Bhargodev Arya</title>
      </Head>
      <Experience portfolioData={portfolioData} />
    </>
  );
};

export async function getStaticProps() {
  let portfolioData = portfolios.portfolio;

  try {
    const response = await axios.get(
      "https://n4rd4luy03.execute-api.us-east-1.amazonaws.com/Dev/portfolio"
    );
    const parsedRes = JSON.parse(response.data.body);
    portfolioData = parsedRes.portfolio;
  } catch {
    // fall back to local portfolioData
  }

  return {
    props: {
      portfolioData,
    },
    revalidate: 3600,
  };
}

export default PortfolioPage;
