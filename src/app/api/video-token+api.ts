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
    const apiKey = process.env.EXPO_PUBLIC_STREAM_API_KEY!;

    // Generate Stream Video token
    const token = jwt.sign(
      {
        user_id: userId,
        iss: apiKey,
        sub: `user/${userId}`,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 60 * 60, // 1 hour
      },
      secret,
      { algorithm: "HS256" },
    );

    return Response.json({ token });
  } catch (error) {
    console.error("Video token error:", error);
    return Response.json(
      { error: "Failed to generate video token" },
      { status: 500 },
    );
  }
}
