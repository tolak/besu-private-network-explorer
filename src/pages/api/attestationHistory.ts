import type { NextApiRequest, NextApiResponse } from "next";
import apiAuth from "../../common/lib/authentication";
import { getAttestationHistory } from "../../common/lib/attestationStorage";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const checkSession = await apiAuth(req, res);
  if (!checkSession) {
    return;
  }

  if (req.method !== "GET") {
    res.status(405).json({ message: "Method not allowed" });
    return;
  }

  try {
    const history = getAttestationHistory();
    res.status(200).json({
      attestations: history,
    });
  } catch (error: any) {
    console.error("Failed to fetch attestation history:", error);
    res.status(500).json({
      message: error.message || "Failed to fetch attestation history",
    });
  }
}

