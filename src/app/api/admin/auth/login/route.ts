import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminToken,
  defaultAdminUsers,
  verifyPassword,
} from "@/lib/adminAuth";
import { getDb } from "@/lib/supabase";

export const runtime = "nodejs";

export async function POST(req: Request) {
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

    let authenticatedUser: {
      username: string;
      name: string;
      role: "super_admin" | "admin" | "officer";
    } | null = null;

    // 1. Try Supabase admin_users table first if configured
    const db = getDb();
    if (db) {
      try {
        const { data: user, error } = await db
          .from("admin_users")
          .select("username, full_name, password_hash, password_salt, role, is_active")
          .eq("username", username)
          .maybeSingle();

        if (!error && user && user.is_active) {
          const isValid = verifyPassword(password, user.password_hash, user.password_salt);
          if (isValid) {
            authenticatedUser = {
              username: user.username,
              name: user.full_name,
              role: user.role,
            };

            // Update last_login timestamp
            await db
              .from("admin_users")
              .update({ last_login: new Date().toISOString() })
              .eq("username", username);
          }
        }
      } catch {
        // Fallback to configured defaults below
      }
    }

    // 2. Check built-in configured admin accounts (fallback for dev/production baseline)
    if (!authenticatedUser) {
      const defaultUser = defaultAdminUsers.find(
        (u) => u.username.toLowerCase() === username.toLowerCase()
      );
      if (defaultUser) {
        const isValid = verifyPassword(password, defaultUser.hash, defaultUser.salt);
        if (isValid) {
          authenticatedUser = {
            username: defaultUser.username,
            name: defaultUser.name,
            role: defaultUser.role,
          };
        }
      }
    }

    if (!authenticatedUser) {
      return NextResponse.json(
        { error: "Invalid username or password. Please check your credentials." },
        { status: 401 }
      );
    }

    // Create signed session token
    const token = createAdminToken(authenticatedUser);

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
