import {
  Container,
  Flex,
  Text,
  Divider,
  Image,
  Box,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useRouter } from "next/router";
const MotionBox = motion(Box);
const MotionContainer = motion(Container);

export default function Footer() {
  const router = useRouter();
  const basePath = router.basePath || "";
  return (
    <>
      <MotionBox
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        mt={20}
      >
        <Divider />
      </MotionBox>
      <MotionContainer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        as="footer"
        py={{ base: "5", md: "5" }}
        maxW={{ base: "container.sm", md: "container.xl" }}
      >
        <Flex
          direction={{ base: "column", md: "row" }}
          align="center"
          justify="space-between"
          gap={4}
        >
          <Image
            src={`${basePath}/images/oppo-logo.png`}
            alt="OPPO Logo"
            height={{ base: "28px", md: "32px" }}
            width="auto"
            objectFit="contain"
          />
          <Text
            align={{ base: "center", md: "right" }}
            fontSize="sm"
            color="subtle"
          >
            Copyright © 2004-2025 OPPO. All rights reserved.
          </Text>
        </Flex>
      </MotionContainer>
    </>
  );
}
