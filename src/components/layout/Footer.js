import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Flex, Text, Link, useColorModeValue } from '@chakra-ui/react';

const Footer = () => {
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  return (
    <Box
      as="footer"
      bg={bgColor}
      borderTop="1px"
      borderColor={borderColor}
      py={4}
      mt="auto"
    >
      <Flex
        direction={{ base: 'column', md: 'row' }}
        maxW="7xl"
        mx="auto"
        px={4}
        justify="space-between"
        align="center"
      >
        <Text fontSize="sm" color="gray.500" mb={{ base: 2, md: 0 }}>
          © {new Date().getFullYear()} Hackath. All rights reserved.
        </Text>
        <Flex direction={{ base: 'column', md: 'row' }} align="center">
          <Link
            as={RouterLink}
            to="/privacy"
            fontSize="sm"
            color="gray.500"
            _hover={{ textDecoration: 'underline' }}
            mb={{ base: 2, md: 0 }}
            mr={{ md: 4 }}
          >
            Privacy Policy
          </Link>
          <Link
            as={RouterLink}
            to="/terms"
            fontSize="sm"
            color="gray.500"
            _hover={{ textDecoration: 'underline' }}
            mb={{ base: 2, md: 0 }}
            mr={{ md: 4 }}
          >
            Terms of Service
          </Link>
          <Link
            href="https://github.com/yourusername/hackath"
            isExternal
            fontSize="sm"
            color="gray.500"
            _hover={{ textDecoration: 'underline' }}
            display="flex"
            alignItems="center"
          >
            <Box as="span" mr={1}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                style={{ display: 'inline-block', verticalAlign: 'middle' }}
              >
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"
                  clipRule="evenodd"
                />
              </svg>
            </Box>
            Source Code
          </Link>
        </Flex>
      </Flex>
    </Box>
  );
};

export default Footer;
