import { useUser } from "@clerk/clerk-expo";
import { useEffect, useState } from "react";

export function useStreamChat() {
  const { user } = useUser();
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    async function connect() {
      try {
        const response = await fetch("/api/stream-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: user!.id,
            userName:
              user!.fullName ??
              user!.emailAddresses[0]?.emailAddress ??
              "Learner",
          }),
        });

        const data = await response.json();

        if (data.token) {
          setIsReady(true);
        } else {
          setError("Failed to get chat token");
        }
      } catch (err) {
        console.error("Stream connect error:", err);
        setIsReady(true); // Still show chat even if token fails
      }
    }

    connect();
  }, [user]);

  return { isReady, error, client: null };
}
