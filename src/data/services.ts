import { Home, ChefHat, Bath, Layers, HardHat, Building2, LucideIcon } from "lucide-react";

export type Service = {
    icon: LucideIcon;
    title: string;
    description: string;
    features: string[];
};

export const services: Service[] = [
    {
        icon: Home,
        title: "Home Renovations",
        description:
            "Full-scale home transformations from concept to completion. We handle every detail so you don't have to.",
        features: ["Interior remodelling", "Structural changes", "Permits handled"],
    },
    {
        icon: ChefHat,
        title: "Kitchen Remodels",
        description:
            "Custom kitchens designed around how you live. Premium cabinetry, countertops, and finishes.",
        features: ["Custom cabinetry", "Countertop installation", "Appliance fit-out"],
    },
    {
        icon: Bath,
        title: "Bathroom Upgrades",
        description:
            "Spa-quality bathrooms built to last. From ensuite additions to full gut renovations.",
        features: ["Tile & stonework", "Custom vanities", "Ensuite additions"],
    },
    {
        icon: Layers,
        title: "Basement Finishing",
        description:
            "Transform your unfinished basement into living space. Legal suites, home gyms, and family rooms.",
        features: ["Legal suite builds", "Waterproofing", "Egress windows"],
    },
    {
        icon: HardHat,
        title: "Roofing & Exteriors",
        description:
            "Protect your investment with quality roofing, siding, and exterior work built for Toronto winters.",
        features: ["Roof replacement", "Siding & cladding", "Eavestroughs"],
    },
    {
        icon: Building2,
        title: "Commercial Builds",
        description:
            "Office fit-outs, retail spaces, and commercial renovations delivered on schedule and on budget.",
        features: ["Office fit-outs", "Retail spaces", "Restaurant builds"],
    },
];