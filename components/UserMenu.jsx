import { Menu, Transition } from "@headlessui/react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import { FaCog, FaUser, FaTag as FaListings } from "react-icons/fa";

export default function UserMenu({ user }) {
  const { connection } = useConnection();
  const { publicKey } = useWallet();

  const [balance, setBalance] = useState(0);

  useEffect(() => {
    if (!publicKey) return;
    connection.getBalance(publicKey).then((b) => {
      setBalance((b / 1000000000).toPrecision(4));
    });
  }, [publicKey, connection]);

  return (
    <Menu as="div" className="relative inline-block text-left">
      <div>
        <Menu.Button
          className="w-[35px] cursor-pointer aspect-square rounded-full mr-2"
          src={user.image}
          as="img"
        ></Menu.Button>
      </div>
      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className="z-50  absolute right-0 mt-2 w-56 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          <Menu.Item
            className={
              "px-2 py-2 pt-3 cursor-pointer text-neutral-700 text-sm font-medium w-56 text-ellipsis overflow-hidden"
            }
            as={"div"}
          >
            {publicKey?.toBase58()}
          </Menu.Item>

          <Menu.Item
            className={"px-2 py-2 text-neutral-700 text-sm font-medium"}
            as={"div"}
          >
            Balance: {balance}.. SOL
          </Menu.Item>

          <MenuItem
            Icon={FaUser}
            label={"My Profile"}
            link={"/user/" + user.email}
          />
          <MenuItem
            Icon={FaListings}
            label={"Manage Listings"}
            link={"/manage-listings"}
          />
          <MenuItem
            Icon={FaCog}
            label={"Edit Profile"}
            link={"/edit-profile"}
          />
        </Menu.Items>
      </Transition>
    </Menu>
  );
}

export const MenuItem = ({ label, link, Icon }) => {
  return (
    <Menu.Item href={link} as={Link}>
      <a
        className={`text-neutral-700 hover:bg-blue-500 hover:text-white flex w-full items-center rounded-md px-2 py-2 text-sm`}
      >
        <Icon className="mr-2" />
        {label}
      </a>
    </Menu.Item>
  );
};
