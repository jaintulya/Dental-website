import { siteConfig } from '@/data/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="big">
          {siteConfig.footer.headlineLine1}
          <br />
          <em>{siteConfig.footer.headlineAccent}</em>
        </div>

        <div className="cols">
          <div>
            <b>Visit</b>
            {siteConfig.clinic.addressLines[0]}
            <br />
            {siteConfig.clinic.addressLines[1]}
          </div>
          <div>
            <b>Hours</b>
            {siteConfig.clinic.hoursShort}
            <br />
            {siteConfig.clinic.hoursSunday}
          </div>
          <div>
            <b>Call</b>
            <a href={siteConfig.contact.phoneHref}>
              {siteConfig.contact.phoneDisplay}
            </a>
          </div>
        </div>

        <small>{siteConfig.clinic.disclaimer}</small>
      </div>
    </footer>
  );
}
