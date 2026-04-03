export type Testimonial = {
    id: string;
    name: string;
    location: string;
    project: string;
    quote: string;
    rating: number;
};

export const testimonials: Testimonial[] = [
    {
        id: "01",
        name: "Sarah & Mark Thompson",
        location: "Leaside, Toronto",
        project: "Full Kitchen Renovation",
        quote:
            "Crestfield completely transformed our 1960s kitchen into something we couldn't have imagined. They were on time, on budget, and communicated every step of the way. We've already referred them to three neighbours.",
        rating: 5,
    },
    {
        id: "02",
        name: "David Okonkwo",
        location: "Leslieville, Toronto",
        project: "Basement Legal Suite",
        quote:
            "I was nervous about the permit process but Crestfield handled everything. The suite was done in 10 weeks and my tenant moved in the following month. Best investment I've made in the property.",
        rating: 5,
    },
    {
        id: "03",
        name: "Priya Mehta",
        location: "Yorkville, Toronto",
        project: "Luxury Ensuite Addition",
        quote:
            "The attention to detail was incredible. Every tile perfectly aligned, the heated floors work flawlessly, and the team left the site spotless every single day. Worth every penny.",
        rating: 5,
    },
];