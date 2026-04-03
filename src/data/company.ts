import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { IconType } from "react-icons";

export type SocialLink = {
    label: string;
    icon: IconType;
    href: string;
};

export const company = {
    name: "Crestfield",
    nameFull: "Crestfield Contracting",
    tagline: "Toronto's trusted general contractor. Licensed, insured, and committed to quality on every project across the GTA.",
    phone: "(416) 555-0123",
    phoneHref: "tel:+14165550123",
    email: "hello@crestfieldcontracting.ca",
    emailHref: "mailto:hello@crestfieldcontracting.ca",
    address: "Toronto, Ontario",
    addressFull: "Toronto, Ontario, Canada",
    hours: "Mon – Fri: 7am – 6pm",
    founded: "2008",
    social: [
        { label: "Facebook", icon: FaFacebookF, href: "#" },
        { label: "LinkedIn", icon: FaLinkedinIn, href: "#" },
        { label: "Instagram", icon: FaInstagram, href: "#" },
    ] as SocialLink[],
};