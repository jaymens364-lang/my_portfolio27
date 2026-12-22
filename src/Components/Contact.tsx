import { profile } from "../data";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <p>
          I am open to internships, projects and conversations. The quickest way
          to reach me is by email.
        </p>
        <a className="email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="buttons">
          <a className="btn" href={profile.github}>GitHub</a>
          <a className="btn" href={profile.linkedin}>LinkedIn</a>
        </div>
      </div>
    </section>
  );
}