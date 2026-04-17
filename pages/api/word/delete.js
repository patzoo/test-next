import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {

if (req.method !== "DELETE") {
    return res.status(405).json({ message: "Method not allowed" });
    }

   const id = req.query.id;

   console.log("id to delete is :", id);

    try {
      const word = await prisma.word.delete({
        where: {
          id: parseInt(id, 10),
        },
      });

      console.log("Word deleted successfully");
      return res.status(200).json(word);
    } catch (e) {
    console.error("Error deleting word:", e);
    return res.status(500).json({ message: "Internal server error" });;
    }
}