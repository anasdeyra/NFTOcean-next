import { Menu, Transition } from "@headlessui/react";
import Link from "next/link";
import { Fragment } from "react";
import { FiEdit, FiUser } from "react-icons/fi";

export default function UserMenu({ user }) {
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
        <Menu.Items className=" absolute right-0 mt-2 w-56 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          <MenuItem
            Icon={FiUser}
            label={"My Profile"}
            link={"/user/" + user.email}
          />
          <MenuItem
            Icon={FiEdit}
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
        className={`text-gray-900 hover:bg-blue-500 hover:text-white flex w-full items-center rounded-md px-2 py-2 text-sm`}
      >
        <Icon className="mr-2" />
        {label}
      </a>
    </Menu.Item>
  );
};
