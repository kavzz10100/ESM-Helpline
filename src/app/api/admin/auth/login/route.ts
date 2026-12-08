import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminToken,
  hasAdminSessionSecret,
  verifyPassword,
} from "@/lib/adminAuth";
import { getDb } from "@/lib/supabase";
import { checkRateLimit, getClientIp, rateLimitExceededResponse } from "@/lib/rateLimit";
import { recordAuditLog } from "@/lib/auditStore";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const clientIp = getClientIp(req);
  const rl = checkRateLimit("admin-login", clientIp, {
    maxRequests: 10,
    windowMs: 15 * 60 * 1000,
  });
  if (!rl.allowed) {
    return rateLimitExceededResponse(rl.retryAfterSeconds);
  }

  try {
    const body = await req.json();
    const username = typeof body.username === "string" ? body.username.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    const db = getDb();
    if (!db || !hasAdminSessionSecret()) {
      return NextResponse.json(
        { error: "Admin sign-in is unavailable until Supabase and the admin session secret are configured." },
        { status: 503 }
      );
    }

    let authenticatedUser: {
      username: string;
      name: string;
      role: "super_admin" | "admin" | "officer";
    } | null = null;

    const { data: user, error: lookupError } = await db
      .from("admin_users")
      .select("username, full_name, password_hash, salt, role, active")
      .eq("username", username)
      .maybeSingle();

    if (lookupError) {
      console.error("Admin account lookup failed:", lookupError.message);
      return NextResponse.json(
        { error: "Admin authentication could not reach its account store." },
        { status: 503 }
      );
    }

    if (user?.active) {
      const isValid = verifyPassword(password, user.password_hash, user.salt);
      if (isValid) {
        authenticatedUser = {
          username: user.username,
          name: user.full_name,
          role: user.role,
        };

        const { error: lastLoginError } = await db
          .from("admin_users")
          .update({ last_login: new Date().toISOString() })
          .eq("username", username);
        if (lastLoginError) {
          console.error("Admin last-login update failed:", lastLoginError.message);
        }
      }
    }

    if (!authenticatedUser) {
      recordAuditLog({
        category: "security",
        action: "ADMIN_LOGIN_FAILED",
        actor: username,
        actorRole: "unknown",
        targetType: "auth",
        targetId: username,
        summary: `Failed admin login attempt for username "${username}".`,
      });
      return NextResponse.json(
        { error: "Invalid username or password. Please check your credentials." },
        { status: 401 }
      );
    }

    // Create signed session token
    const token = createAdminToken(authenticatedUser);

    recordAuditLog({
      category: "admin_action",
      action: "ADMIN_LOGIN_SUCCESS",
      actor: authenticatedUser.name,
      actorRole: authenticatedUser.role,
      targetType: "auth",
      targetId: authenticatedUser.username,
      summary: `Admin user "${authenticatedUser.username}" (${authenticatedUser.role}) signed in.`,
    });

    const res = NextResponse.json({
      success: true,
      user: {
        username: authenticatedUser.username,
        name: authenticatedUser.name,
        role: authenticatedUser.role,
      },
    });

    // Set secure HttpOnly cookie
    const isProduction = process.env.NODE_ENV === "production";
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
      maxAge: 24 * 60 * 60, // 24 hours
      path: "/",
    });

    return res;
  } catch (error) {
    return NextResponse.json(
      { error: "Authentication service error. Please try again later." },
      { status: 500 }
    );
  }
}
