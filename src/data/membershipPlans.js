// Set `price` (e.g. "₹1,500") and `period` once pricing is confirmed.
const features = ["Gym Access", "Standard Facilities", "Membership Support"];

export const membershipPlans = [
  {
    id: "monthly",
    name: "Monthly",
    duration: "1 Month Access",
    price: null,
    features,
    recommended: false,
  },
  {
    id: "quarterly",
    name: "Quarterly",
    duration: "3 Months Access",
    price: null,
    features,
    recommended: true,
  },
  {
    id: "annual",
    name: "Annual",
    duration: "12 Months Access",
    price: null,
    features,
    recommended: false,
  },
];

export const PRICE_PLACEHOLDER = "Contact for Pricing";
