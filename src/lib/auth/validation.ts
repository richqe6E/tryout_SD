/**
 * Validasi form akun. Fungsi murni — dipakai di form (klien) dan di server.
 */

export type FieldErrors<T extends string> = Partial<Record<T, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Nomor HP Indonesia: 08xx / +628xx / 628xx, 10–14 digit. */
const PHONE_PATTERN = /^(?:\+?62|0)8\d{8,11}$/;
/** Username siswa/admin: huruf kecil, angka, titik, atau garis bawah (3–24 karakter). */
const USERNAME_PATTERN = /^[a-z0-9._]{3,24}$/;

export const PASSWORD_MIN_LENGTH = 6;

export type IdentifierKind = "email" | "phone" | "username";

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase();
}

/** Kenali isian username, email, atau nomor HP. */
export function parseIdentifier(raw: string): { kind: IdentifierKind; value: string } | null {
  const value = raw.trim();
  if (!value) return null;
  if (EMAIL_PATTERN.test(value)) return { kind: "email", value: value.toLowerCase() };
  const digits = value.replace(/[\s-]/g, "");
  if (PHONE_PATTERN.test(digits)) return { kind: "phone", value: digits.replace(/^(\+?62)/, "0") };
  const username = normalizeUsername(value);
  if (USERNAME_PATTERN.test(username)) return { kind: "username", value: username };
  return null;
}

export type RegisterValues = {
  name: string;
  identifier: string;
  className?: string;
  password: string;
};

export function validateRegister(values: RegisterValues): FieldErrors<keyof RegisterValues> {
  const errors: FieldErrors<keyof RegisterValues> = {};
  if (values.name.trim().length < 2) errors.name = "Isi nama lengkap minimal 2 huruf.";
  const rawIdentifier = values.identifier.trim();
  if (!rawIdentifier) {
    errors.identifier = "Isi username untuk masuk (mis. budi.5a).";
  } else {
    const parsed = parseIdentifier(rawIdentifier);
    if (!parsed) {
      errors.identifier = "Username 3–24 karakter, hanya huruf kecil, angka, titik (.), atau garis bawah (_).";
    }
  }
  if (values.className && values.className.trim().length > 24) {
    errors.className = "Nama kelas maksimal 24 karakter.";
  }
  const passwordError = validatePassword(values.password);
  if (passwordError) errors.password = passwordError;
  return errors;
}

/** Aturan password ramah anak SD: minimal 6 karakter tanpa spasi saja. */
export function validatePassword(password: string): string | undefined {
  if (password.trim().length < PASSWORD_MIN_LENGTH) {
    return `Password minimal ${PASSWORD_MIN_LENGTH} karakter.`;
  }
  return undefined;
}

/** Samarkan tujuan pengiriman kode: n***@contoh.id / 0812****7890 / b***a */
export function maskIdentifier(kind: IdentifierKind, value: string) {
  if (kind === "email") {
    const [local, domain] = value.split("@");
    return `${local.slice(0, 1)}***@${domain}`;
  }
  if (kind === "phone") {
    return `${value.slice(0, 4)}****${value.slice(-4)}`;
  }
  return `${value.slice(0, 2)}***${value.slice(-1)}`;
}

export type LoginValues = { identifier: string; password: string };

export function validateLogin(values: LoginValues): FieldErrors<keyof LoginValues> {
  const errors: FieldErrors<keyof LoginValues> = {};
  if (!values.identifier.trim()) errors.identifier = "Isi username kamu.";
  else if (!parseIdentifier(values.identifier)) {
    errors.identifier = "Format username tidak valid (gunakan huruf, angka, titik, atau _).";
  }
  if (!values.password) errors.password = "Isi password.";
  return errors;
}

/** Hanya izinkan pengalihan ke path internal (cegah open redirect). */
export function safeNextPath(next: string | null | undefined, fallback = "/") {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  return next;
}
