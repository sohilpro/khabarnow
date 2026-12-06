import { jwtVerify, SignJWT } from "jose";

export const SESSION_COOKIE = "kn_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

export type Session = { adminId: number; name: string };

function secretKey() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("AUTH_SECRET باید در .env.local تنظیم شود (حداقل ۱۶ کاراکتر).");
  }
  return new TextEncoder().encode(secret);
}

export async function signSession(session: Session): Promise<string> {
  return new SignJWT({ name: session.name })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(session.adminId))
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(secretKey());
}

export async function verifyToken(token: string | undefined): Promise<Session | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), { algorithms: ["HS256"] });
    const adminId = Number(payload.sub);
    if (!adminId) return null;
    return { adminId, name: String(payload.name ?? "") };
  } catch {
    return null;
  }
}