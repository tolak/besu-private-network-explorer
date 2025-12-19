import { useState, useRef } from "react";
import {
  Box,
  Card,
  CardBody,
  Heading,
  Text,
  Textarea,
  Button,
  HStack,
  VStack,
  useToast,
} from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faCheck, faUpload } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import getConfig from "next/config";
const { publicRuntimeConfig } = getConfig();

export default function AttestationSubmit() {
  const [quoteData, setQuoteData] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const toast = useToast();

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result;
        if (result instanceof ArrayBuffer) {
          // Convert ArrayBuffer to hex
          const bytes = new Uint8Array(result);
          const hex = Array.from(bytes)
            .map((b) => b.toString(16).padStart(2, "0"))
            .join("");
          setQuoteData("0x" + hex);
        } else if (typeof result === "string") {
          // If it's already a string (text file), use it directly
          setQuoteData(result);
        }
      };
      // Try to read as text first (for hex text files), fallback to ArrayBuffer for binary
      if (file.type === "text/plain" || file.name.endsWith(".txt") || file.name.endsWith(".hex")) {
        reader.readAsText(file);
      } else {
        reader.readAsArrayBuffer(file);
      }
    }
  };

  const handleVerify = async () => {
    if (!quoteData.trim()) {
      toast({
        title: "Error",
        description: "Please provide a quote to verify",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsVerifying(true);
    try {
      const response = await axios({
        method: "POST",
        url: `/api/attestationVerify`,
        headers: {
          "Content-Type": "application/json",
        },
        data: JSON.stringify({
          quote: quoteData.trim(),
        }),
        baseURL: `${publicRuntimeConfig.QE_BASEPATH}`,
      });

      if (response.data.success) {
        toast({
          title: "Success",
          description: "Attestation verified successfully",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
        setQuoteData("");
        // Trigger refresh of history
        window.dispatchEvent(new Event("attestationSubmitted"));
      } else {
        toast({
          title: "Verification Failed",
          description: response.data.message || "Failed to verify attestation",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to verify attestation",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const pastedText = e.clipboardData.getData("text");
    if (pastedText) {
      setQuoteData(pastedText);
    }
  };

  return (
    <Card mb={6} boxShadow="md">
      <CardBody>
        <VStack spacing={4} align="stretch">
          <Box>
            <Heading as="h2" size="md" mb={2}>
              SUBMIT ATTESTATION REPORT
            </Heading>
            <Text fontSize="sm" color="gray.600">
              Upload your attestation quote as a binary file or hex text
            </Text>
          </Box>

          <Textarea
            placeholder="Paste hex quote or drop file
0x03000200000000000a00...
Drag and drop your file here"
            value={quoteData}
            onChange={(e) => setQuoteData(e.target.value)}
            onPaste={handlePaste}
            minH="200px"
            fontFamily="monospace"
            fontSize="sm"
          />

          <HStack spacing={4} justify="center">
            <Button
              leftIcon={<FontAwesomeIcon icon={faCheck as IconProp} />}
              colorScheme="green"
              onClick={handleVerify}
              isLoading={isVerifying}
              loadingText="Verifying..."
            >
              Verify
            </Button>
            <Text>or</Text>
            <Button
              leftIcon={<FontAwesomeIcon icon={faUpload as IconProp} />}
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
            >
              Upload File
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".bin,.hex,.txt"
              style={{ display: "none" }}
              onChange={handleFileUpload}
            />
          </HStack>
        </VStack>
      </CardBody>
    </Card>
  );
}

