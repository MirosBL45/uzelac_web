import { PUBLIC_BASE, SERVICE_BASE, TEMPLATE_BASE } from "./constants";

export const CONTACT_LIMITS = { name: 100, subject: 150, message: 3000 };
export const CONTACT_THROTTLE_MS = 30000;
export const CONTACT_THROTTLE_ID = "contact-form"; // localStorage key used by EmailJS
export const MIN_FILL_TIME_MS = 3000;

const TOO_MANY_REQUESTS = 429;

// Only bots see the honeypot field, so any text in it means spam
export function isHoneypotFilled(value) {
  return value.trim() !== "";
}

// `timeOnPage` is in ms since the page started loading
export function isFilledTooFast(timeOnPage) {
  return timeOnPage < MIN_FILL_TIME_MS;
}

// One word of random letters, like "GTtOAihPwSyNAiLefx"
function isRandomWord(text) {
  const word = text.trim();
  const capitalsAfterSmall = word.match(/\p{Ll}(?=\p{Lu})/gu) ?? [];
  return /^\p{L}{10,}$/u.test(word) && capitalsAfterSmall.length >= 2;
}

// Both have to be random, so that a real message with an unusual subject still gets through
export function isGibberish(subject, message) {
  return isRandomWord(subject) && isRandomWord(message);
}

// EmailJS is loaded here because it reads localStorage as soon as it loads. In browsers that
// block site data that throws an error, and it would stop the whole page from showing.
export async function sendContactForm(form) {
  const { default: emailjs } = await import("@emailjs/browser");

  try {
    await emailjs.sendForm(SERVICE_BASE, TEMPLATE_BASE, form, {
      publicKey: PUBLIC_BASE,
      blockHeadless: true,
      limitRate: { id: CONTACT_THROTTLE_ID, throttle: CONTACT_THROTTLE_MS },
    });
  } catch (error) {
    // EmailJS starts the 30 s before sending, so a failed message would block the next try too
    if (error?.status !== TOO_MANY_REQUESTS) localStorage.removeItem(CONTACT_THROTTLE_ID);
    throw error;
  }
}
