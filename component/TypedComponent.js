import React, { useEffect, useRef } from "react";
import Typed from "typed.js";

const TypedComponent = ({ strings }) => {
  const el = useRef(null);
  const typed = useRef(null);

  useEffect(() => {
    typed.current = new Typed(el.current, {
      strings: strings.split(","),
      typeSpeed: 30,
      backSpeed: 50,
      loop: true,
    });

    return () => typed.current.destroy();
  }, [strings]);

  return (
    <div className="typedIntro">
      <span ref={el} id="typedDiv"></span>
    </div>
  );
};

export default TypedComponent;
