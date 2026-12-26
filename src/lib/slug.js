// "Puberty ceremonies" becomes "puberty-ceremonies". Tamil names keep their letters.
export const slugify = (name) => String(name).toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
