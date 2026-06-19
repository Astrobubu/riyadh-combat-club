import Image from "next/image";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import { BOOKING_URL, INSTAGRAM, PHONE, PHONE_PRETTY, SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <Image src="/logoRCC.svg" alt="Riyadh Combat Club" width={66} height={58} className="footer__logo" />
            <p>
              Riyadh Combat Club. Saudi Arabia&apos;s combat sports academy. Discipline,
              confidence, and community, on and off the mat.
            </p>
            <div className="footer__apps">
              <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn btn--ghost-light btn--sm">
                <FaApple aria-hidden="true" focusable="false" />
                App Store
              </a>
              <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn btn--ghost-light btn--sm">
                <FaGooglePlay aria-hidden="true" focusable="false" />
                Google Play
              </a>
            </div>
          </div>
          <nav className="footer__nav" aria-label="Footer">
            <div>
              <h4>Train</h4>
              <a href="#classes">Classes</a>
              <a href="#programs">Programs</a>
              <a href="#coaches">Coaches</a>
            </div>
            <div>
              <h4>Visit</h4>
              <a href="#branches">Branches</a>
              <a href="#join">Free trial</a>
              <a href="#final">Get started</a>
            </div>
            <div>
              <h4>Contact</h4>
              <a href={`tel:${PHONE}`}>{PHONE_PRETTY}</a>
              <a href={INSTAGRAM} target="_blank" rel="noopener">
                @ry.combat
              </a>
              <a href={SITE} target="_blank" rel="noopener">
                riyadhcombatclub.sa
              </a>
            </div>
          </nav>
        </div>
        <div className="footer__bottom">
          <span>© Riyadh Combat Club. All rights reserved.</span>
          <span>
            Website designed by{" "}
            <a href="https://constantlabs.ai" target="_blank" rel="noopener" className="footer__credit">
              ConstantLabs
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
