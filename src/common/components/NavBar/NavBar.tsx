import Link from "next/link";
import { Flex, Button, HStack, Divider, chakra, Image, Text, VStack } from "@chakra-ui/react";
import MobileNav from "./MobileNav";
import { NavItems } from "../../types/NavBar";
import { ColorModeSwitcher } from "./ColorModeSwitcher";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { motion } from "framer-motion";
import { useRouter } from "next/router";

export default function NavBar() {
  const router = useRouter();
  const basePath = router.basePath || "";
  return (
    <chakra.header id="header">
      <motion.section
        initial={{ opacity: 0 }}
        whileInView="visible"
        viewport={{ once: true }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Flex w="100%" px="6" py="5" align="center" justify="space-between">
          <Link href="/" passHref>
            <HStack spacing={3} cursor="pointer">
              <Image
                src={`${basePath}/images/oppo-logo.png`}
                alt="OPPO Logo"
                width="120px"
                height="auto"
                objectFit="contain"
              />
              <VStack spacing={0} align="start" display="flex">
                <Text
                  fontSize={{ base: "xs", md: "lg" }}
                  lineHeight="1.2"
                  color="gray.700"
                  _dark={{ color: "gray.200" }}
                  noOfLines={1}
                >
                  OPPO PCC Private Blockchain Explorer
                </Text>
              </VStack>
            </HStack>
          </Link>
          {/* TODO: fix me up to avoid duplication of items  */}
          <HStack spacing="5" display={{ base: "none", md: "flex" }}>
            {NavItems.map((item, i) => (
              <Link key={i} href={"/" + item["label"].toLowerCase()} passHref>
                <Button
                  leftIcon={
                    <FontAwesomeIcon
                      icon={item["icon"] as IconProp}
                      fontSize="1.25rem"
                    />
                  }
                  variant="ghost"
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </HStack>
          <HStack>
            <MobileNav />
            <ColorModeSwitcher justifySelf="flex-end" />
          </HStack>
        </Flex>
        <Divider />
      </motion.section>
    </chakra.header>
  );
}
