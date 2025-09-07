import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Flex,
  Button,
  useColorModeValue,
  Stack,
  Link,
  Text,
  useDisclosure,
  useColorMode,
  IconButton,
  HStack,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Avatar,
  MenuDivider,
  useToast,
} from '@chakra-ui/react';
import { MoonIcon, SunIcon, HamburgerIcon, CloseIcon } from '@chakra-ui/icons';
import { useWeb3 } from '../../context/Web3Context';
import { shortenAddress } from '../../utils/helpers';

const NavLink = ({ children, to }) => (
  <Link
    as={RouterLink}
    px={2}
    py={1}
    rounded={'md'}
    _hover={{
      textDecoration: 'none',
      bg: useColorModeValue('gray.200', 'gray.700'),
    }}
    to={to}
  >
    {children}
  </Link>
);

export default function Header() {
  const { colorMode, toggleColorMode } = useColorMode();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { account, active, connectWallet, disconnectWallet } = useWeb3();
  const toast = useToast();

  const handleConnect = async () => {
    try {
      // In a real app, you would use Web3Modal or similar
      // For now, we'll just show a placeholder
      toast({
        title: 'Wallet Connection',
        description: 'Connect your wallet using a Web3 provider',
        status: 'info',
        duration: 5000,
        isClosable: true,
      });
    } catch (error) {
      console.error('Error connecting wallet:', error);
      toast({
        title: 'Error',
        description: 'Failed to connect wallet',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    }
  };

  return (
    <Box bg={useColorModeValue('white', 'gray.800')} px={4} boxShadow="sm">
      <Flex h={16} alignItems={'center'} justifyContent={'space-between'}>
        <IconButton
          size={'md'}
          icon={isOpen ? <CloseIcon /> : <HamburgerIcon />}
          aria-label={'Open Menu'}
          display={{ md: 'none' }}
          onClick={isOpen ? onClose : onOpen}
        />
        <HStack spacing={8} alignItems={'center'}>
          <RouterLink to="/">
            <Text fontSize="xl" fontWeight="bold">
              Hackath
            </Text>
          </RouterLink>
          <HStack as={'nav'} spacing={4} display={{ base: 'none', md: 'flex' }}>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/staking">Staking</NavLink>
            <NavLink to="/escrow">Escrow</NavLink>
            <NavLink to="/governance">Governance</NavLink>
          </HStack>
        </HStack>

        <Flex alignItems={'center'}>
          <Stack direction={'row'} spacing={4} alignItems="center">
            <IconButton
              variant="ghost"
              onClick={toggleColorMode}
              icon={colorMode === 'light' ? <MoonIcon /> : <SunIcon />}
              aria-label="Toggle theme"
            />
            {active ? (
              <Menu>
                <MenuButton
                  as={Button}
                  rounded={'full'}
                  variant={'link'}
                  cursor={'pointer'}
                  minW={0}
                >
                  <HStack>
                    <Avatar size={'sm'} name={account} />
                    <Text display={{ base: 'none', md: 'block' }}>
                      {shortenAddress(account)}
                    </Text>
                  </HStack>
                </MenuButton>
                <MenuList>
                  <MenuItem as={RouterLink} to="/profile">
                    My Profile
                  </MenuItem>
                  <MenuDivider />
                  <MenuItem onClick={disconnectWallet}>Sign Out</MenuItem>
                </MenuList>
              </Menu>
            ) : (
              <Button
                colorScheme="blue"
                size="sm"
                onClick={handleConnect}
                isLoading={false}
                loadingText="Connecting..."
              >
                Connect Wallet
              </Button>
            )}
          </Stack>
        </Flex>
      </Flex>

      {isOpen ? (
        <Box pb={4} display={{ md: 'none' }}>
          <Stack as={'nav'} spacing={4}>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/staking">Staking</NavLink>
            <NavLink to="/escrow">Escrow</NavLink>
            <NavLink to="/governance">Governance</NavLink>
          </Stack>
        </Box>
      ) : null}
    </Box>
  );
}
