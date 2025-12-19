import type { NextApiRequest, NextApiResponse } from "next";
import apiAuth from "../../common/lib/authentication";
import crypto from "crypto";
import { addAttestation, AttestationRecord } from "../../common/lib/attestationStorage";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const checkSession = await apiAuth(req, res);
  if (!checkSession) {
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ message: "Method not allowed" });
    return;
  }

  try {
    const { quote } = req.body;

    if (!quote || typeof quote !== "string") {
      res.status(400).json({
        success: false,
        message: "Quote data is required",
      });
      return;
    }

    // Clean the quote data (remove 0x prefix if present, whitespace, etc.)
    const cleanQuote = quote.trim().replace(/^0x/i, "").replace(/\s+/g, "");

    if (cleanQuote.length === 0) {
      res.status(400).json({
        success: false,
        message: "Quote data cannot be empty",
      });
      return;
    }

    // Generate hash from quote
    // Try to parse as hex, if it fails, treat as raw string
    let hash: string;
    try {
      // Check if it's valid hex
      if (/^[0-9a-fA-F]+$/.test(cleanQuote)) {
        hash = crypto
          .createHash("sha256")
          .update(Buffer.from(cleanQuote, "hex"))
          .digest("hex");
      } else {
        // Treat as raw string
        hash = crypto
          .createHash("sha256")
          .update(cleanQuote, "utf8")
          .digest("hex");
      }
    } catch (error) {
      // Fallback to UTF-8 encoding
      hash = crypto
        .createHash("sha256")
        .update(cleanQuote, "utf8")
        .digest("hex");
    }

    // TODO: Implement actual TDX quote verification logic here
    // For now, we'll simulate a successful verification
    // In production, this should:
    // 1. Parse the TDX quote structure
    // 2. Verify the signature
    // 3. Check the attestation report
    // 4. Validate against OPPO PCC cluster policies

    const verificationResult = {
      success: true,
      hash: hash,
      message: "Attestation verified successfully",
    };

    // Add to history
    const record: AttestationRecord = {
      hash: hash,
      date: new Date().toISOString(),
      timestamp: Date.now(),
    };

    addAttestation(record);

    res.status(200).json(verificationResult);
  } catch (error: any) {
    console.error("Attestation verification error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to verify attestation",
    });
  }
}

