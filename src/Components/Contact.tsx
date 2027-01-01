import { Icon } from "@iconify/react";
import github from "@iconify-icons/logos/github-icon";
import linkedin from "@iconify-icons/logos/linkedin-icon";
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
          <a className="btn social-link" href={profile.github}>
            <Icon className="social-icon" icon={github} width="19" height="19" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a className="btn social-link" href={profile.linkedin}>
            <Icon className="social-icon" icon={linkedin} width="19" height="19" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}