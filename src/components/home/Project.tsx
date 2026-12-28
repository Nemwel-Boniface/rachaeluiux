import ProjectMedia from "./ProjectMedia";

export default function Project() {
  return (
    <section id="work">
      <div className="wrap">
        <h2>Featured Project</h2>
        <article className="proj">
          <ProjectMedia />
          <div className="info">
            <div>
              <h3>Eventsi</h3>
              <p className="about">
                A web dashboard for people who run events. You can create an event, set ticket prices and see who
                has bought a ticket, all in one place. I designed the UX and UI.
              </p>
            </div>
            <div className="side">
              <dl className="more">
                <div>
                  <dt>Role</dt>
                  <dd>Product Designer</dd>
                </div>
                <div>
                  <dt>Scope</dt>
                  <dd>UX and UI design</dd>
                </div>
              </dl>
              {/* A plain link, not next/link: the full page load keeps each page's stylesheet separate. */}
              <a className="open" href="/work/eventsi">
                Open project
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
