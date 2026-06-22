import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/styles.css";
import RBNavBar from "../component/RBNavBar";
import ParticlesBackground from "../component/ParticlesBackground";

function MovieApp({ Component, pageProps }) {
  return (
    <div>
      <ParticlesBackground />
      <RBNavBar />
      <Component {...pageProps} />
    </div>
  );
}

export default MovieApp;
