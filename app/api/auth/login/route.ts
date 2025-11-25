import { NextResponse, type NextRequest } from "next/server"
import { sql } from "@/lib/db"
import type { User } from "@/lib/db"
import bcrypt from "bcryptjs"

async function verifyUser(username: string, password: string): Promise<User | null> {
    
  try {
    const result = await sql`
      SELECT id, username, password_hash, email 
      FROM users 
      WHERE username = ${username}
    `

    if (result.length === 0) {
      return null
    }

    const user = result[0] as User & { password_hash: string }
    const passwordMatch = await bcrypt.compare(password, user.password_hash)

    if (!passwordMatch) {
      return null
    }

    // Return user without password_hash
    return {
      id: user.id,
      username: user.username,
      email: user.email,
    } as User
  } catch (error) {
    console.error("Auth error:", error)
    return null
  }
}

export async function POST(request: NextRequest) {
  try {
    let body

    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
    }

    const { username, password } = body
  
    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required" },
        { status: 400 }
      )
    }

 

    const user = await verifyUser(username, password)

    if (!user) {
      return NextResponse.json(
        { error: "Invalid username or password" },
        { status: 401 }
      )
    }

    // Create the response object
    const response = NextResponse.json(
      {
        success: true,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
        },
      },
      { status: 200 }
    )

    // Set session cookie
    response.cookies.set("session", JSON.stringify({
      userId: user.id,
      username: user.username,
    }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",                 // <— IMPORTANT FIX
      maxAge: 60 * 60 * 24 * 7,  // 7 days
    })

    return response
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
