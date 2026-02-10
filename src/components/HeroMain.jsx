import HeroHeadline from "./HeroHeadline";
import HeroCTA from "./HeroCTA";
import heroimage from "../assets/heroimage.jpg";

const HeroMain = () => {
  return (
    <div className="hero-body">
      {/* Left - Text */}
      <div className="hero-main">
        <HeroHeadline />
        <HeroCTA />
      </div>

      {/* Right - Circular Image */}
      <a
        href="https://www.linkedin.com/in/yenthly-devolder-356690243/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="hero-sub">
          <img
            className="hero-image"
            src={heroimage}
            alt="Design that drives growth"
          />
        </div>
      </a>
    </div>
  );
};

export default HeroMain;
