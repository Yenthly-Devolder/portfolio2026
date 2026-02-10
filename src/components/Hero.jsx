import HeroHeadline from "./HeroHeadline";
import HeroCTA from "./HeroCTA";
import heroimage from "../assets/heroimage.jpg";

const HeroMain = () => {
  return (
    <div className="hero-body">
      {/* Left Column - Text Content */}
      <div className="hero-main">
        <HeroHeadline />
        <HeroCTA />
      </div>

      {/* Right Column - Circular Image */}
      <div className="hero-image-container">
        <img
          className="hero-image"
          src={heroimage}
          alt="Design that drives growth"
        />
      </div>
    </div>
  );
};

export default HeroMain;