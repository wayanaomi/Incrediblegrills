import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";

const COOKIE_NAME = "incrediblegrills_admin_session";
const SESSION_DURATION = 60 * 60 * 8;

function getSecret() {
  const secret = process.env.INCREDIBLEGRILLS_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("INCREDIBLEGRILLS_SESSION_SECRET is missing or invalid.");
  }

  return new TextEncoder().encode(secret);
}

export async function verifyAdminCredentials(
  email: string,
  password: string
) {
  const configuredEmail = process.env.INCREDIBLEGRILLS_ADMIN_EMAIL;
  const passwordHash = process.env.INCREDIBLEGRILLS_ADMIN_PASSWORD_HASH;

  if (!configuredEmail || !passwordHash) {
    return false;
  }

  if (email.trim().toLowerCase() !== configuredEmail.toLowerCase()) {
    return false;
  }

  return bcrypt.compare(password, passwordHash);
}

export async function createAdminSession() {
  const token = await new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject("incrediblegrills-admin")
    .setIssuer("incrediblegrills")
    .setAudience("incrediblegrills-admin")
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(getSecret());

  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION,
  });
}

export async function verifyAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return false;
  }

  try {
    const { payload } = await jwtVerify(token, getSecret(), {
      issuer: "incrediblegrills",
      audience: "incrediblegrills-admin",
    });

    return (
      payload.sub === "incrediblegrills-admin" &&
      payload.role === "admin"
    );
  } catch {
    return false;
  }
}

export async function destroyAdminSession() {
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}
