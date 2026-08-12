import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/styles.css";
import RBNavBar from "../component/RBNavBar";
import Footer from "../component/Footer";

function PortfolioApp({ Component, pageProps }) {
  return (
    <div>
      <RBNavBar />
      <Component {...pageProps} />
      <Footer />
    </div>
  );
}

export default PortfolioApp;
