export type Project = {
    id: string;
    title: string;
    category: string;
    location: string;
    duration: string;
    description: string;
    tags: string[];
    image: string;
};

export const projects: Project[] = [
    {
        id: "01",
        title: "Leaside Kitchen & Dining",
        category: "Kitchen Remodel",
        location: "Leaside, Toronto",
        duration: "6 weeks",
        description:
            "Complete gut renovation of a 1960s kitchen. Custom white oak cabinetry, quartzite countertops, and an open-concept dining integration.",
        tags: ["Custom Cabinetry", "Open Concept", "Quartzite"],
        image: "https://images.unsplash.com/photo-1682888813913-e13f18692019?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
        id: "02",
        title: "Leslieville Legal Suite",
        category: "Basement Finishing",
        location: "Leslieville, Toronto",
        duration: "10 weeks",
        description:
            "Full basement conversion into a self-contained legal rental suite with separate entrance, full kitchen, and egress windows.",
        tags: ["Legal Suite", "Egress Windows", "Permit Ready"],
        image: "https://images.unsplash.com/photo-1721742736338-b54d9a851aa0?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
        id: "03",
        title: "Yorkville Luxury Ensuite",
        category: "Bathroom Upgrade",
        location: "Yorkville, Toronto",
        duration: "4 weeks",
        description:
            "High-end ensuite featuring heated floors, freestanding soaker tub, walk-in rainfall shower, and custom stone tile.",
        tags: ["Heated Floors", "Soaker Tub", "Stone Tile"],
        image: "https://images.unsplash.com/photo-1638799869566-b17fa794c4de?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
];