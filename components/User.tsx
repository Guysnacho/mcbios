import { Avatar } from "@/components/ui/avatar";
import { Box, Flex, Text } from "@chakra-ui/react";

export const User = ({
  fname,
  lname,
  access,
}: {
  fname: string | undefined | null;
  lname: string | undefined | null;
  /** admin | member */
  access: "admin" | "member" | undefined | null;
}) => (
  <Flex>
    <Avatar src="https://api.dicebear.com/9.x/thumbs/png?seed=Lily&size=75" />
    <Box ml="3">
      <Text fontWeight="bold">
        {fname} {lname}
      </Text>
      <Text fontSize="sm">{access === "admin" ? "MCBIOS Admin" : "MCBIOS Member"}</Text>
    </Box>
  </Flex>
);
