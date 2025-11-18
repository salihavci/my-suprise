import React, { useEffect, useState } from "react";
import "./Slider.css";

const slides = [
  {
    src: require("../images/i1.jpeg"),
    cutout: require("../images/i1-removebg.png"),
    title: "Sunrise Surprise",
    subtitle: "Start your day with a bright idea",
  },
  {
    src: require("../images/i2.jpeg"),
    cutout: require("../images/i2-removebg.png"),
    title: "Ocean Escape",
    subtitle: "Breathe in the salty air",
  },
  {
    src: require("../images/i3.jpeg"),
    cutout: require("../images/i3-removebg.png"),
    title: "Mountain Calm",
    subtitle: "Find peace in the peaks",
  },
  {
    src: require("../images/i4.jpeg"),
    cutout: require("../images/i4-removebg.png"),
    title: "Golden Coast",
    subtitle: "Warm light on water",
  },
  {
    src: require("../images/i5.jpeg"),
    cutout: require("../images/i5-removebg.png"),
    title: "Forest Mist",
    subtitle: "Quiet in the trees",
  },
];

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showCutout, setShowCutout] = useState(false);
  const length = slides.length;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setCurrent((c) => (c + 1) % length), 4500);
    return () => clearInterval(id);
  }, [paused, length]);

  // update main-container background variable when current slide changes
  useEffect(() => {
    const container = document.querySelector(".main-container");
    if (!container) return;
    container.style.setProperty("--main-bg", `url(${slides[current].src})`);
    return () => {
      if (container) container.style.removeProperty("--main-bg");
    };
  }, [current]);

  function goTo(index) {
    setCurrent((index + length) % length);
  }

  return (
    <div
      className={`slider ${showCutout ? "tilt" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setShowCutout(false);
      }}
    >
      <div
        className="slider-bg"
        style={{ backgroundImage: `url(${slides[current].src})` }}
        aria-hidden="true"
      />
      <div className="slides">
        {slides.map((s, i) => (
          <div
            key={i}
            className={`slide ${i === current ? "active" : ""} ${
              i === current && showCutout ? "with-cutout" : ""
            }`}
            aria-hidden={i !== current}
            onMouseEnter={() => {
              if (i === current && s.cutout) setShowCutout(true);
            }}
            onMouseLeave={() => {
              if (i === current) setShowCutout(false);
            }}
          >
            <img src={s.src} alt={s.title} className="slide-main-img" />
            {s.cutout && i === current && showCutout && (
              <img
                src={s.cutout}
                alt={`${s.title} cutout`}
                className="cutout-img"
              />
            )}

            <div className="caption">
              <h2 className="caption-title">{s.title}</h2>
              <p className="caption-sub">{s.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        className="nav prev"
        onClick={() => {
          goTo(current - 1);
          setShowCutout(false);
        }}
        aria-label="Previous"
      >
        ‹
      </button>
      <button
        className="nav next"
        onClick={() => {
          goTo(current + 1);
          setShowCutout(false);
        }}
        aria-label="Next"
      >
        ›
      </button>

      <div className="dots">
        {slides.map((s, i) => (
          <button
            key={i}
            className={`dot ${i === current ? "active" : ""}`}
            onClick={() => {
              goTo(i);
              setShowCutout(false);
            }}
            aria-label={`Go to slide ${i + 1}`}
            style={{ backgroundImage: `url(${s.src})` }}
          />
        ))}
      </div>
    </div>
  );
}
