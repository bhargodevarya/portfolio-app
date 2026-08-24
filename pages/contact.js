import { useEffect } from "react";
import { useRouter } from "next/router";

const Contact = () => {
  const router = useRouter();
  useEffect(() => { router.replace("/#contact"); }, [router]);
  return null;
};

export default Contact;
