export const hospitalsData = [
    {
        id: 1,
        name: "Apollo Spectra, Delhi",
        location: "Delhi",
        procedure: "Total Knee Replacement",
        image: "/Hospitals/apollo.webp",
        doctors: [
            { id: "dr1", name: "Dr. Ramesh Kumar" },
            { id: "dr2", name: "Dr. Priya Sharma" }
        ],
        roomTypes: ["General Ward", "Semi-Private", "Private"],
        pricing: {
            "dr1": {
                "General Ward": 3200,
                "Semi-Private": 3800,
                "Private": 4500
            },
            "dr2": {
                "General Ward": 3000,
                "Semi-Private": 3600,
                "Private": 4200
            }
        }
    },
    {
        id: 2,
        name: "Max Saket, Delhi",
        location: "Delhi",
        procedure: "Total Knee Replacement",
        image: "/Hospitals/max.webp",
        doctors: [
            { id: "dr3", name: "Dr. Vikram Singh" },
            { id: "dr4", name: "Dr. Anita Desai" },
            { id: "dr5", name: "Dr. Mohit Verma" }
        ],
        roomTypes: ["General Ward", "Semi-Private", "Private", "Suite"],
        pricing: {
            "dr3": {
                "General Ward": 3500,
                "Semi-Private": 4200,
                "Private": 5000,
                "Suite": 6500
            },
            "dr4": {
                "General Ward": 3400,
                "Semi-Private": 4000,
                "Private": 4800,
                "Suite": 6200
            },
            "dr5": {
                "General Ward": 3100,
                "Semi-Private": 3700,
                "Private": 4400,
                "Suite": 5800
            }
        }
    },
    {
        id: 3,
        name: "Fortis Gurgaon",
        location: "Gurgaon",
        procedure: "Total Knee Replacement",
        image: "/Hospitals/f gurgaon.webp",
        doctors: [
            { id: "dr6", name: "Dr. Sunil Mehta" }
        ],
        roomTypes: ["Semi-Private", "Private"],
        pricing: {
            "dr6": {
                "Semi-Private": 3900,
                "Private": 4600
            }
        }
    }
];

export const conversionRates = {
    USD: 1,
    INR: 83,
    NGN: 1550
};
