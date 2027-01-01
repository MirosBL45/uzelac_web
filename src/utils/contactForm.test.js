import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import emailjs from "@emailjs/browser";

import {
  CONTACT_LIMITS,
  CONTACT_THROTTLE_ID,
  CONTACT_THROTTLE_MS,
  MIN_FILL_TIME_MS,
  isFilledTooFast,
  isGibberish,
  isHoneypotFilled,
  sendContactForm,
} from "./contactForm";

vi.mock("@emailjs/browser", () => ({ default: { sendForm: vi.fn() } }));
vi.mock("./constants", () => ({
  SERVICE_BASE: "service",
  TEMPLATE_BASE: "template",
  PUBLIC_BASE: "public",
}));

describe("contact form limits", () => {
  it("keeps the agreed values", () => {
    expect(CONTACT_LIMITS).toEqual({ name: 100, subject: 150, message: 3000 });
    expect(CONTACT_THROTTLE_MS).toBe(30000);
    expect(MIN_FILL_TIME_MS).toBe(3000);
  });
});

describe("isHoneypotFilled", () => {
  it("ignores an empty field and spaces", () => {
    expect(isHoneypotFilled("")).toBe(false);
    expect(isHoneypotFilled("   ")).toBe(false);
  });

  it("recognizes a filled field", () => {
    expect(isHoneypotFilled("https://spam.example")).toBe(true);
  });
});

describe("isFilledTooFast", () => {
  it("stops only the first 3 seconds", () => {
    expect(isFilledTooFast(0)).toBe(true);
    expect(isFilledTooFast(MIN_FILL_TIME_MS - 1)).toBe(true);
    expect(isFilledTooFast(MIN_FILL_TIME_MS)).toBe(false);
  });
});

describe("isGibberish", () => {
  it.each([
    ["NoZKPaNfxTtaYNFT", "JPmtfJlkujpWsdZBpYjOBrWb"],
    ["GTtOAihPwSyNAiLefx", "UzSIkORdEcefhqrFrF"],
    ["BZReiUksnncQFupqezO", "FyCPVxBXmaJRqdzVaJZq"],
    ["dNgUOAicMtnwhJkkkmsOiRJ", "JwOUgFJtYrDPZovjvKixk"],
    ["uFhZpXxpClAxQrozY", "dAAbHWzmkkFnxSUWVDNzIgsW"],
  ])("recognizes spam %s / %s", (subject, message) => {
    expect(isGibberish(subject, message)).toBe(true);
    expect(isGibberish(` ${subject} `, `${message}\n`)).toBe(true);
  });

  it.each([
    ["Lighting for a concert", "Hello, do you have a free date in June?"],
    ["Ponuda", "Zdravo, zanima me cena rasvete za koncert."],
    ["Сотрудничество", "Здравствуйте, сколько стоит лазерное шоу?"],
    ["Collaboration", "Congratulations"],
    ["Dobrodošli", "Pozdravljamo"],
    ["Сотрудничество", "Здравствуйте"],
    ["BelgradeArena", "SkyMusic"],
    ["LIGHTSHOWBELGRADE", "CALLMEPLEASE"],
  ])("lets a normal message through: %s / %s", (subject, message) => {
    expect(isGibberish(subject, message)).toBe(false);
  });

  it("needs both the subject and the message to be random", () => {
    expect(isGibberish("LightShowBelgrade", "Do you work outside Serbia?")).toBe(false);
    expect(isGibberish("Ponuda", "GTtOAihPwSyNAiLefx")).toBe(false);
  });
});

describe("sendContactForm", () => {
  const form = {};
  const removeItem = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("localStorage", { removeItem });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetAllMocks();
  });

  it("sends the form with the spam protection", async () => {
    emailjs.sendForm.mockResolvedValue({ status: 200 });

    await sendContactForm(form);

    expect(emailjs.sendForm).toHaveBeenCalledExactlyOnceWith("service", "template", form, {
      publicKey: "public",
      blockHeadless: true,
      limitRate: { id: CONTACT_THROTTLE_ID, throttle: CONTACT_THROTTLE_MS },
    });
    expect(removeItem).not.toHaveBeenCalled();
  });

  it.each([
    ["the network fails", new TypeError("Failed to fetch")],
    ["EmailJS returns an error", { status: 500 }],
    ["an env variable is missing", "The public key is required"],
  ])("allows a new try right away when %s", async (_, error) => {
    emailjs.sendForm.mockRejectedValue(error);

    await expect(sendContactForm(form)).rejects.toBe(error);
    expect(removeItem).toHaveBeenCalledExactlyOnceWith(CONTACT_THROTTLE_ID);
  });

  it("keeps the 30 s limit when the message is sent too soon", async () => {
    const error = { status: 429 };
    emailjs.sendForm.mockRejectedValue(error);

    await expect(sendContactForm(form)).rejects.toBe(error);
    expect(removeItem).not.toHaveBeenCalled();
  });
});
