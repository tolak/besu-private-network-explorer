import { GetServerSideProps } from "next";
import type { Session } from "next-auth";
import { useSession, getSession } from "next-auth/react";
import AccessDenied from "../common/components/Misc/AccessDenied";
import { Container, Heading, Box } from "@chakra-ui/react";
import AttestationSubmit from "../common/components/Attestation/AttestationSubmit";
import AttestationHistory from "../common/components/Attestation/AttestationHistory";
import { QuorumConfig } from "../common/types/QuorumConfig";
import { configReader } from "../common/lib/getConfig";
import getConfig from "next/config";
const { publicRuntimeConfig } = getConfig();

interface IProps {
  config: QuorumConfig;
}

export default function Attestation({ config }: IProps) {
  const { data: session, status } = useSession();
  const loading = status === "loading";

  if (typeof window !== "undefined" && loading) return null;
  if (!session && publicRuntimeConfig.DISABLE_AUTH === "false") {
    return <AccessDenied />;
  }

  return (
    <>
      <Container maxW={{ base: "container.sm", md: "container.xl" }} py={8}>
        <Box mb={6}>
          <Heading as="h1" size="lg" mb={2}>
            Attestation
          </Heading>
        </Box>
        <AttestationSubmit />
        <AttestationHistory />
      </Container>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<{
  session: Session | null;
}> = async (context) => {
  const res = await configReader();
  const config: QuorumConfig = JSON.parse(res);
  return {
    props: {
      config,
      session: await getSession(context),
    },
  };
};

