export const products = [
    {
        name: "Compact Storage Bin",
        price: 18,
        solves: ["organize equipment"],
        requiresDrilling: false,
    },
    {
        name: "Wall Storage Rack",
        price: 35,
        solves: ["organize equipment", "free floor space"],
        requiresDrilling: true,
    },
    {
        name: "Over-Door Organizer",
        price: 25,
        solves: ["organize equipment", "free floor space"],
        requiresDrilling: false,
    },
];

const userNeeds = {
    goal: "free floor space",
    maxBudget: 40,
    allowDrilling: true,
};

export function findMatchingProducts(items, needs) {
    const matches = items.filter((item) => {
        const solvesGoal = item.solves.includes(needs.goal);
        const withinBudget = item.price <= needs.maxBudget;
        const installationAllowed =
            needs.allowDrilling || !item.requiresDrilling;

        return solvesGoal && withinBudget && installationAllowed;
    });

    matches.sort((a, b) => a.price - b.price);

    return matches.map((item) => ({
        name: item.name,
        price: item.price,
        reason: `Helps ${needs.goal}, costs $${item.price} within your $${needs.maxBudget} budget, and ${item.requiresDrilling ? "requires drilling, which you allow" : "requires no drilling"}.`,
    }));
}

const results = findMatchingProducts(products, userNeeds);

if (results.length === 0) {
    console.log("No products match your current requirements.");
} else {
    console.log(results);
}
