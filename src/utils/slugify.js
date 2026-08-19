/**
 * Generates an SEO-friendly URL slug from a string.
 * @param {string} text
 * @returns {string}
 */
export function slugify(text) {
  if (!text) return "";
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/&/g, "-and-")
    .replace(/[\s\W-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Format Indian currency amounts into standard readable formats (e.g. ₹45 Lakhs, ₹1.5 Cr, ₹18,000/mo)
 * @param {number} amount
 * @param {string} purpose
 * @returns {string}
 */
export function formatPrice(amount, purpose = "sale") {
  if (!amount && amount !== 0) return "Price on Request";
  
  if (purpose === "rent") {
    return `₹${amount.toLocaleString("en-IN")}/month`;
  }
  
  if (amount >= 10000000) {
    const cr = (amount / 10000000).toFixed(2).replace(/\.00$/, "");
    return `₹${cr} Crore`;
  } else if (amount >= 100000) {
    const lakhs = (amount / 100000).toFixed(2).replace(/\.00$/, "");
    return `₹${lakhs} Lakhs`;
  } else {
    return `₹${amount.toLocaleString("en-IN")}`;
  }
}

/**
 * Format square feet with unit
 * @param {number} area
 * @param {string} unit
 * @returns {string}
 */
export function formatArea(area, unit = "sq.ft") {
  if (!area) return "N/A";
  return `${area.toLocaleString("en-IN")} ${unit}`;
}
