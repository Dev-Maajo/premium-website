import { forwardRef } from "react";

const footerLinks = {
  Services: [
    { label: "Website Design", href: "#services" },
    { label: "AI Automation", href: "#services" },
    { label: "Lead Generation", href: "#services" },
    { label: "Branding", href: "#services" },
  ],
  Company: [
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Blog", href: "#" },
  ],
  Connect: [
    { label: "hello@novascale.io", href: "mailto:hello@novascale.io" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Twitter / X", href: "#" },
  ],
};

const Footer = forwardRef(function Footer(props, ref) {
  return (
    <footer
      ref={ref}
      className="border-t border-nova-border bg-nova-charcoal/20 pt-16 pb-8 px-5 md:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-14">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <div className="font-bold text-nova-white text-xl tracking-tight">
              NovaScale
            </div>
            <p className="text-sm text-nova-muted leading-relaxed max-w-[200px]">
              Built for brands that dominate.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([col, links]) => (
            <div key={col}>
              <div className="text-xs font-semibold tracking-[0.15em] uppercase text-nova-muted mb-5">
                {col}
              </div>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-nova-silver hover:text-nova-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-nova-border pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-nova-muted">
            © 2026 NovaScale. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-nova-muted hover:text-nova-silver transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-nova-muted hover:text-nova-silver transition-colors duration-200"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
