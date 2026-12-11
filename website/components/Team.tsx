import React from "react";
import "./team.css";

const people = [
  {
    "name": "Noel Villasis",
    "role": "Property Claims Workflow",
    "bio": "Noel studies how claim teams collect site records and hand unresolved questions to the next reviewer.",
    "image": "/team-portraits/noel-villasis.jpg"
  },
  {
    "name": "Imani Carver",
    "role": "Evidence Product Design",
    "bio": "Imani designs the view that links each draft fact to its source and shows what evidence is still missing.",
    "image": "/team-portraits/imani-carver.jpg"
  },
  {
    "name": "Walter Fenwick",
    "role": "Field Documentation Research",
    "bio": "Walter studies how site logs, photos and statements arrive from the field and how reviewers can identify gaps.",
    "image": "/team-portraits/walter-fenwick.jpg"
  }
];

export function Team({ standalone = false, showPageLink = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-losspacket" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">San Francisco, United States</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the LossPacket team</Heading>
          <p>The team behind a more inspectable record for insured-side commercial property loss.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {showPageLink && <p className="portfolio-team-page-link"><a href="/team">View the Team page</a></p>}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
