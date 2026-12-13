/** Icon paths exported from the Figma file */
const SOCIALS = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com',
    icon: (
      <>
        <path d="M23 22.5H25.5L26.5 18.5H23V16.5C23 15.47 23 14.5 25 14.5H26.5V11.14C26.174 11.097 24.943 11 23.643 11C20.928 11 19 12.657 19 15.7V18.5H16V22.5H19V31H23V22.5Z" fill="currentColor" />
      </>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com',
    icon: (
      <>
        <path d="M12 20C12 16.229 12 14.343 13.172 13.172C14.344 12.001 16.229 12 20 12H22C25.771 12 27.657 12 28.828 13.172C29.999 14.344 30 16.229 30 20V22C30 25.771 30 27.657 28.828 28.828C27.656 29.999 25.771 30 22 30H20C16.229 30 14.343 30 13.172 28.828C12.001 27.656 12 25.771 12 22V20Z" strokeWidth="2" stroke="currentColor" />
        <path d="M25.5 18C26.3284 18 27 17.3284 27 16.5C27 15.6716 26.3284 15 25.5 15C24.6716 15 24 15.6716 24 16.5C24 17.3284 24.6716 18 25.5 18Z" fill="currentColor" />
        <path d="M24 21C24 22.6569 22.6569 24 21 24C19.3431 24 18 22.6569 18 21C18 19.3431 19.3431 18 21 18C22.6569 18 24 19.3431 24 21Z" strokeWidth="2" stroke="currentColor" />
      </>
    ),
  },
  {
    label: 'X',
    href: 'https://x.com',
    icon: (
      <>
        <path d="M25.8201 29.768L12.7531 12.968C12.6842 12.8793 12.6416 12.7731 12.6301 12.6614C12.6186 12.5497 12.6387 12.437 12.6881 12.3361C12.7375 12.2353 12.8142 12.1503 12.9094 12.0909C13.0047 12.0315 13.1148 12 13.2271 12H15.7071C15.7984 12.0001 15.8884 12.0211 15.9704 12.0613C16.0524 12.1015 16.1241 12.1599 16.1801 12.232L29.2471 29.032C29.3159 29.1207 29.3585 29.2269 29.37 29.3386C29.3815 29.4503 29.3614 29.563 29.312 29.6639C29.2626 29.7647 29.186 29.8497 29.0907 29.9091C28.9954 29.9685 28.8854 30 28.7731 30H26.2931C26.2018 29.9999 26.1117 29.9789 26.0297 29.9387C25.9478 29.8985 25.8761 29.8401 25.8201 29.768Z" strokeWidth="1.5" stroke="currentColor" />
        <path d="M29 12L13 30" strokeWidth="1.5" strokeLinecap="round" stroke="currentColor" />
      </>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com',
    icon: (
      <>
        <path d="M15.9399 14C15.9397 14.5304 15.7287 15.039 15.3534 15.4139C14.9782 15.7888 14.4694 15.9993 13.9389 15.999C13.4085 15.9987 12.8999 15.7878 12.525 15.4125C12.1501 15.0372 11.9397 14.5284 11.9399 13.998C11.9402 13.4676 12.1512 12.959 12.5264 12.5841C12.9017 12.2092 13.4105 11.9987 13.9409 11.999C14.4714 11.9993 14.98 12.2102 15.3549 12.5855C15.7297 12.9607 15.9402 13.4696 15.9399 14ZM15.9999 17.48H11.9999V30H15.9999V17.48ZM22.3199 17.48H18.3399V30H22.2799V23.43C22.2799 19.77 27.0499 19.43 27.0499 23.43V30H30.9999V22.07C30.9999 15.9 23.9399 16.13 22.2799 19.16L22.3199 17.48Z" fill="currentColor" />
      </>
    ),
  },
]

export function SocialLinks() {
  return (
    <ul className="flex w-max gap-4 lg:gap-8">
      {SOCIALS.map(({ label, href, icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            onClick={(event) => event.stopPropagation()}
            className="grid size-[42px] place-items-center rounded-full border border-nitro text-nitro transition hover:bg-nitro hover:text-black"
          >
            <svg viewBox="0 0 42 42" fill="none" className="size-10" aria-hidden>
              {icon}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
