import { builtins } from "./builtins";

const UPLOAD = /^\/api\/images\/[a-f0-9]{24}$/;
const SHIPPED_VIDEOS = ["/videos/vd1.mp4", "/videos/vd2.mp4"];
const LIMITS = { textarea: 2000, default: 200 };

const percent = (value) => Math.min(100, Math.max(0, Math.round(Number(value) || 0)));
const isBuiltin = (src) => src.startsWith("builtin:") && Object.hasOwn(builtins, src.slice(8));

function cleanValue(field, value) {
  if (field.type === "image" || field.type === "video") {
    const src = String(value?.src ?? "");
    const known = UPLOAD.test(src) || (field.type === "image" ? isBuiltin(src) : SHIPPED_VIDEOS.includes(src));
    if (!known) throw new Error(`${field.label}: choose a file`);
    const media = { src, x: percent(value?.x), y: percent(value?.y) };
    if (field.type === "video") return media;
    if (field.decorative) return { ...media, alt: "" };
    const alt = String(value?.alt ?? "").trim().slice(0, LIMITS.default);
    if (!alt) throw new Error(`${field.label}: describe the photo in a few words`);
    return { ...media, alt };
  }

  if (field.type === "checkbox") return value === true;

  if (field.type === "list") {
    value ??= [];
    if (!Array.isArray(value) || value.length > (field.max ?? 50)) throw new Error(`${field.label}: too many entries`);
    if (value.length < (field.min ?? 0)) throw new Error(`${field.label}: keep at least one ${field.itemName}`);
    return value.map((item, index) => {
      try {
        return cleanFields(field.fields, item);
      } catch (err) {
        throw new Error(`${field.label}, ${field.itemName} ${index + 1}. ${err.message}`);
      }
    });
  }

  let text = String(value ?? "").trim();
  if (field.type === "whatsapp") text = text.replace(/[\s()+-]/g, "");
  if (!text) {
    if (field.required) throw new Error(`${field.label} is required`);
    return "";
  }
  if (text.length > (LIMITS[field.type] ?? LIMITS.default)) throw new Error(`${field.label} is too long`);

  const wrong = {
    link: !/^(\/(?!\/)[^\s]*|https:\/\/[^\s]+)$/.test(text) && "start with / or https://",
    number: !/^\d{1,7}$/.test(text) && "use digits only",
    year: !/^(19|20)\d\d$/.test(text) && "use a year like 2015",
    tel: !/^\+?[\d\s()-]{7,20}$/.test(text) && "use digits only",
    whatsapp: !/^\d{9,15}$/.test(text) && "use digits only, with the country code",
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text) && "this is not an email address",
    url: !/^https:\/\/[^\s]+$/.test(text) && "start the address with https://",
  }[field.type];
  if (wrong) throw new Error(`${field.label}: ${wrong}`);
  return text;
}

// Keeps only the fields in the schema, and throws a readable message on bad input
export function cleanFields(fields, input) {
  return Object.fromEntries(fields.map((field) => [field.key, cleanValue(field, input?.[field.key])]));
}
