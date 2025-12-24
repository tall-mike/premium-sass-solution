import Link from "next/link";

const footerSections = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Security", href: "/security" },
      { label: "Integrations", href: "/features" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Documentation", href: "/docs" },
      { label: "Support", href: "/support" },
      { label: "Sustainability Report", href: "/about" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Cookie Policy", href: "/privacy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className='border-t border-border bg-card'>
      <div className='container mx-auto px-4 py-12'>
        <div className='grid grid-cols-2 md:grid-cols-5 gap-8 mb-12'>
          {/* Brand */}
          <div className='col-span-2 md:col-span-1'>
            <Link href='/' className='flex items-center gap-2 mb-4'>
              <div className='w-8 h-8 bg-[var(--gold)] rounded-sm flex items-center justify-center'>
                <span className='text-black font-bold text-lg'>N</span>
              </div>
              <span className='text-xl font-bold'>NexaFlow</span>
            </Link>
            <p className='text-sm text-muted-foreground mb-4'>
              AI-powered workflow automation for a sustainable future. Automate
              smarter, impact harder.
            </p>
          </div>

          {/* Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className='font-semibold mb-4'>{section.title}</h3>
              <ul className='space-y-2'>
                {section.links.map((link, index) => (
                  <li key={`${section.title}-${index}`}>
                    <Link
                      href={link.href}
                      className='text-sm text-muted-foreground hover:text-[var(--gold)] transition-colors'
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className='pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4'>
          <p className='text-sm text-muted-foreground'>
            © 2025 NexaFlow. All rights reserved.
          </p>
          <div className='flex gap-6'>
            <Link
              href='#'
              className='text-sm text-muted-foreground hover:text-[var(--gold)] transition-colors'
            >
              Twitter
            </Link>
            <Link
              href='#'
              className='text-sm text-muted-foreground hover:text-[var(--gold)] transition-colors'
            >
              LinkedIn
            </Link>
            <Link
              href='#'
              className='text-sm text-muted-foreground hover:text-[var(--gold)] transition-colors'
            >
              GitHub
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
