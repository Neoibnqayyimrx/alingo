import jwt from "jsonwebtoken";

export async function POST(request: Request) {
  try {
    const { userId, userName } = await request.json();

    if (!userId || !userName) {
      return Response.json(
        { error: "userId and userName are required" },
        { status: 400 },
      );
    }

    const secret = process.env.STREAM_SECRET_KEY!;

    // Generate Stream user token manually — v9 compatible
    const token = jwt.sign({ user_id: userId }, secret, { algorithm: "HS256" });

    return Response.json({ token });
  } catch (error) {
    console.error("Stream token error:", error);
    return Response.json(
      { error: "Failed to generate token" },
      { status: 500 },
    );
  }
}
