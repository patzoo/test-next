import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {
      if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
    }
    try { 
        const senntences = await prisma.sentence.findMany({
            orderBy: {
                id: 'desc',
            },
        });
        return res.status(200).json(senntences);
    } catch (error) {
        console.error("Error listing sentences:", error);
        return res.status(500).json({ message: "Internal server error" });
    }   
}