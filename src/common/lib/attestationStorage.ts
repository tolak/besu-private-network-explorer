interface AttestationRecord {
  hash: string;
  date: string;
  timestamp: number;
}

// In-memory storage for demo purposes
// In production, this should be stored in a database
let attestationHistory: AttestationRecord[] = [];

export function addAttestation(record: AttestationRecord): void {
  attestationHistory.unshift(record);
  // Keep only last 100 records
  if (attestationHistory.length > 100) {
    attestationHistory = attestationHistory.slice(0, 100);
  }
}

export function getAttestationHistory(): AttestationRecord[] {
  return [...attestationHistory]; // Return a copy to prevent mutation
}

export type { AttestationRecord };

