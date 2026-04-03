import { LucideIcon, ShieldCheck, Clock4, Hammer, MapPin } from "lucide-react";

export type WhyUsItem = {
    icon: LucideIcon;
    stat: string;
    title: string;
    description: string;
};

export const whyUsItems: WhyUsItem[] = [
    {
        icon: ShieldCheck,
        stat: "100%",
        title: "Licensed & Insured",
        description:
            "Fully licensed by the Ontario College of Trades and carrying comprehensive liability insurance on every project. You're protected from day one.",
    },
    {
        icon: Clock4,
        stat: "98%",
        title: "On-Time Delivery",
        description:
            "We set realistic timelines and stick to them. Our project managers keep every trade coordinated so your build never stalls.",
    },
    {
        icon: Hammer,
        stat: "15+",
        title: "Years of Craft",
        description:
            "Over 15 years building across Toronto and the GTA. We've seen every challenge a renovation can throw at you — and we know how to handle it.",
    },
    {
        icon: MapPin,
        stat: "500+",
        title: "Toronto Local",
        description:
            "We live and work in the communities we build in. Local knowledge means faster permits, trusted subtrades, and real accountability.",
    },
];