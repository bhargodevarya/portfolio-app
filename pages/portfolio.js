import { useEffect } from "react";
import { useRouter } from "next/router";

const Portfolio = () => {
  const router = useRouter();
  useEffect(() => { router.replace("/#work"); }, [router]);
  return null;
};

export default Portfolio;
