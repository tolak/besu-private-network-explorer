import { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardBody,
  Heading,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  Text,
  Spinner,
  Center,
  HStack,
} from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faCircle } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import getConfig from "next/config";
const { publicRuntimeConfig } = getConfig();

interface AttestationRecord {
  hash: string;
  date: string;
  timestamp: number;
}

export default function AttestationHistory() {
  const [attestations, setAttestations] = useState<AttestationRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAttestations = async () => {
    try {
      const response = await axios({
        method: "GET",
        url: `/api/attestationHistory`,
        baseURL: `${publicRuntimeConfig.QE_BASEPATH}`,
      });
      setAttestations(response.data.attestations || []);
    } catch (error) {
      console.error("Failed to fetch attestations:", error);
      setAttestations([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAttestations();

    const handleRefresh = () => {
      fetchAttestations();
    };

    window.addEventListener("attestationSubmitted", handleRefresh);
    return () => {
      window.removeEventListener("attestationSubmitted", handleRefresh);
    };
  }, []);

  const formatTimeAgo = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  // Show full hash, but allow it to wrap if needed

  return (
    <Card boxShadow="md">
      <CardBody>
        <Heading as="h2" size="md" mb={4}>
          RECENT ATTESTATIONS
        </Heading>

        {isLoading ? (
          <Center py={8}>
            <Spinner size="lg" />
          </Center>
        ) : attestations.length === 0 ? (
          <Text color="gray.500" textAlign="center" py={8}>
            No attestations yet
          </Text>
        ) : (
          <Box overflowX="auto" maxH="500px" overflowY="auto">
            <Table variant="simple" size="sm">
              <Thead position="sticky" top={0} bg="white" zIndex={1}>
                <Tr>
                  <Th>REPORT HASH</Th>
                  <Th>DATE</Th>
                </Tr>
              </Thead>
              <Tbody>
                {attestations.map((attestation, index) => (
                  <Tr key={index}>
                    <Td>
                      <HStack spacing={2} align="center">
                        <FontAwesomeIcon
                          icon={faCircle as IconProp}
                          color="green"
                          fontSize="8px"
                        />
                        <Text fontFamily="monospace" fontSize="xs" wordBreak="break-all">
                          {attestation.hash}
                        </Text>
                      </HStack>
                    </Td>
                    <Td>
                      <Text fontSize="sm" color="gray.600">
                        {formatTimeAgo(attestation.timestamp)}
                      </Text>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </Box>
        )}
      </CardBody>
    </Card>
  );
}

