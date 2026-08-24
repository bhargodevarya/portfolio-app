import { useEffect } from "react";
import { useRouter } from "next/router";

const About = () => {
  const router = useRouter();
  useEffect(() => { router.replace("/#expertise"); }, [router]);
  return null;
};

export default About;
