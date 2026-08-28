import Particles, { ParticlesProvider, useParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { getParticleConfig } from "../data/particleData";

const ParticlesCanvas = () => {
  const { loaded } = useParticlesProvider();

  if (!loaded) return null;

  return (
    <Particles id="particle-canvas" options={getParticleConfig()} />
  );
};

const ParticlesBackground = () => (
  <ParticlesProvider init={loadSlim}>
    <ParticlesCanvas />
  </ParticlesProvider>
);

export default ParticlesBackground;
