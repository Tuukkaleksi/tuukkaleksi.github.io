import { InstagramIcon, GithubIcon, LinkedinIcon, SoundcloudIcon, FacebookIcon, XIcon } from "./SocialIcons";
import type { SocialLink } from "@/types";

const icons = {
  github: GithubIcon, linkedin: LinkedinIcon, twitter: XIcon,
  instagram: InstagramIcon, facebook: FacebookIcon, soundcloud: SoundcloudIcon,
};

export function SocialLinks({ links }: { links: SocialLink[] }) {
  return (
    <div className="social-links">
      {links.map(({ name, href, icon }) => {
        const Icon = icons[icon];
        return (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
