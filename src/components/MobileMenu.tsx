/**
 * Native disclosure menu: every header destination stays reachable on small
 * screens without hiding navigation behind script-only state.
 * @param props - Menu label, destinations, and the single account destination.
 * @returns The mobile navigation disclosure.
 */
export function MobileMenu(props: {
  label: string;
  links: { href: string; label: string }[];
  accountHref: string;
  accountLabel: string;
}) {
  return (
    <details className="msc-menu">
      <summary className="msc-menu__toggle">
        <span className="msc-menu__icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        {props.label}
      </summary>
      <nav className="msc-menu__panel" aria-label={props.label}>
        <ul className="msc-menu__list">
          {props.links.map((link) => (
            <li key={link.href}>
              <a className="msc-menu__link" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a className="msc-menu__link" href={props.accountHref}>
              {props.accountLabel}
            </a>
          </li>
        </ul>
      </nav>
    </details>
  );
}
