/**
 * Pengguna yang daftar dengan username atau nomor HP saja tetap butuh email unik (wajib di Better Auth).
 * Dipakai alamat internal yang tidak pernah ditampilkan atau dikirimi email.
 */
const PHONE_EMAIL_DOMAIN = "hp.tryoutyuk.local";
const USERNAME_EMAIL_DOMAIN = "siswa.latihansoalyuk.internal";

export function phoneToInternalEmail(phone: string) {
  return `${phone}@${PHONE_EMAIL_DOMAIN}`;
}

export function usernameToInternalEmail(username: string) {
  return `${username.trim().toLowerCase()}@${USERNAME_EMAIL_DOMAIN}`;
}

export function isInternalEmail(email: string | null | undefined) {
  if (!email) return false;
  return email.endsWith(`@${PHONE_EMAIL_DOMAIN}`) || email.endsWith(`@${USERNAME_EMAIL_DOMAIN}`);
}
