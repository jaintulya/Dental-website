import { Depth } from "@/studio/depth";
import "@fontsource-variable/dm-sans/index.css";
import "./base.css";
import "./motion.css";
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <Depth />
        <noscript>
          <style>{`button,.menu,.sitebar .switcher,.brandHead .menu,.shelves,.slider,.row[role=group]{display:none!important}.publication .sitebar{flex-wrap:wrap}.publication .brandHead{flex-wrap:wrap}.publication .brandHead nav:not(.shown){display:flex;position:static;flex-wrap:wrap;order:4;width:100%;padding:0;background:inherit;color:inherit}.film[data-section=home] .brandHead{margin-bottom:0;background:#aec6fa}.publication .prints button{display:block!important}.invitation .inviteBook{display:block!important}.inviteBook .rsvp{display:none}.folio .serviceBook,.folio .exhibit,.publication .request button{display:none!important}.publication .sitebar noscript{max-width:54%}.publication .sitebar noscript a{background:#fff;color:#141414}.publication .brandHead nav a{color:inherit}.publication .brandHead nav:not(.shown){gap:10px}.folio .intro{display:block}.publication .sitebar .btn{font-size:12px;white-space:normal}.publication .passage{height:auto}.publication .passage>div{position:relative;top:auto}`}</style>
        </noscript>
        <a href="#main" className="skip">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
