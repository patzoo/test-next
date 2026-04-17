import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const words = await prisma.word.findMany({
      orderBy: { createdAt: "desc" },
    });

    return res.status(200).json(words);
  } catch (error) {
    console.error("Error listing words:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}