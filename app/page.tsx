export default function Home() {
  return (
    <main className="page">
      <section className="hero" aria-labelledby="hero-title">
        <span className="eyebrow">Hero token</span>
        <h1 id="hero-title">
          A token to help low-income residents access vital resources.
        </h1>
        <p>
          Hero gives residents a clear, dignified starting point for finding
          support across food assistance, housing stability, healthcare access,
          and transportation needs.
        </p>
        <div className="actions">
          <a className="primaryAction" href="#resources">
            Explore resources
          </a>
          <a className="secondaryAction" href="#impact">
            See how it helps
          </a>
        </div>
        <ul className="resources" id="resources">
          <li>
            <strong>Food support</strong>
            Find programs that help families keep meals on the table.
          </li>
          <li>
            <strong>Housing help</strong>
            Connect to rent relief, shelter, and stability resources.
          </li>
          <li>
            <strong>Healthcare access</strong>
            Discover clinics, benefits, and preventative care options.
          </li>
          <li id="impact">
            <strong>Transportation assistance</strong>
            Reach work, school, and appointments without extra barriers.
          </li>
        </ul>
      </section>
    </main>
  );
}
