import { prisma } from "../../../../lib/prisma";

export default async function handler(req, res) {
  if (req.method !== "DELETE") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const id = req.query.id;

  if (!id) {
    return res.status(400).json({ message: "Missing id" });
  }

  try {
    const deleted = await prisma.sentence.delete({
      where: {
        id: parseInt(id, 10),
      },
    });

    return res.status(200).json(deleted);
  } catch (e) {
    console.error("Error deleting sentence record:", e);
    return res.status(500).json({ message: "Internal server error" });
    }
}