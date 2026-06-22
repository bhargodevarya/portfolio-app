const PARTICLE_CONFIG = {
  particles: {
    number: {
      value: 50,
    },
    size: {
      value: 3,
    },
    move: {
      enable: true,
    },
    links: {
      enable: true,
    },
  },
  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: "repulse",
      },
    },
  },
}

export const getParticleConfig = () => PARTICLE_CONFIG
