import { aboutParagraphs, facts } from "../data";

export default function About(){
    return(
        <section id="about">
      <div className="wrap">
        <h2>About me</h2>
        <div className="about-grid">
          <div className="about-text">
            {aboutParagraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <dl className="facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>

    );
}