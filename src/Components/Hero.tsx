import {profile} from "../data";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-text">
          <p className="kicker">{profile.kicker}</p>
          <h1>Hello, I am {profile.name}</h1>
          <p className="intro">{profile.intro}</p>
          <div className="buttons">
            <a className="btn primary" href="#projects">View my work</a>
            <a className="btn outline" href="#contact">Contact me</a>
          </div>
        </div>
        <div className="portrait">
          <img src={profile.portrait} alt={`Portrait of ${profile.name}`} />
        </div>
      </div>
    </section>
  );
}