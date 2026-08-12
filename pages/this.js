import Head from "next/head";
import axios from "axios";
import TechStack from "../component/TechStack";

const ThisPage = ({ techData }) => {
  return (
    <>
      <Head>
        <title>Tech Stack | Bhargodev Arya</title>
      </Head>
      <TechStack techData={techData} />
    </>
  );
};

export async function getStaticProps() {
  let techData = [];

  try {
    const response = await axios.get(
      "https://n4rd4luy03.execute-api.us-east-1.amazonaws.com/Dev/buildstack"
    );
    const parsedRes = JSON.parse(response.data.body);
    techData = parsedRes.technologies || [];
  } catch {
    // fall back to empty array
  }

  return {
    props: {
      techData,
    },
    revalidate: 3600,
  };
}

export default ThisPage;
