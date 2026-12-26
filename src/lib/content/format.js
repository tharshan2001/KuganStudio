// 1650 becomes "Rs. 1,650"
export const rupees = (amount) => `Rs. ${Number(amount).toLocaleString("en-LK")}`;

export const priceRows = (list) => list.map(({ item, price }) => [item, rupees(price)]);

// A textarea with one entry per line
export const lines = (text) => text.split("\n").map((line) => line.trim()).filter(Boolean);
