import { Fragment, useState } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { FiCheck } from "react-icons/fi";

export default function CollectionSelectInput({ data, onChange }) {
  const [selected, setSelected] = useState(null);

  return (
    <Listbox
      value={selected}
      onChange={(v) => {
        setSelected(v);
        onChange(v);
      }}
    >
      <div className="relative custom_input__style">
        <Listbox.Button className="border h-[54px] relative w-full cursor-default rounded-lg bg-white py-[10px] px-[22px] pr-10 text-left focus:outline-none focus-visible:border-indigo-500 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-orange-300 sm:text-sm">
          {selected ? (
            <div className="flex gap-2 cursor-pointer items-center">
              <img
                className="object-cover aspect-square w-8 rounded-full"
                src={selected.coverImage}
              />
              <span className={`block truncate font-semibold`}>
                {selected.name}
              </span>
            </div>
          ) : (
            <span>Select your collection</span>
          )}
        </Listbox.Button>
        <Transition
          as={Fragment}
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
            {data &&
              data.length !== 0 &&
              data.map((collection, i) => (
                <Listbox.Option
                  key={i}
                  className={({ active }) =>
                    `relative cursor-default select-none py-2 pl-10 pr-4 ${
                      active ? "bg-neutral-50 " : ""
                    }`
                  }
                  value={collection}
                >
                  {({ selected }) => (
                    <div className="flex gap-2 cursor-pointer items-center">
                      <img
                        className="object-cover aspect-square w-8 rounded-full"
                        src={collection.coverImage}
                      />
                      <span
                        className={`block truncate ${
                          selected ? "font-semibold" : "font-normal"
                        }`}
                      >
                        {collection.name}
                      </span>
                      {selected && (
                        <FiCheck className="ml-auto text-[#6297FF]" />
                      )}
                    </div>
                  )}
                </Listbox.Option>
              ))}
            {data && data.length === 0 && (
              <Listbox.Option
                disabled
                className={`relative cursor-default select-none py-2 px-4`}
              >
                You Have no collections!
              </Listbox.Option>
            )}
            {!data && (
              <Listbox.Option
                disabled
                className={`relative cursor-default select-none py-2 px-4`}
              >
                <>
                  <div role="status" className=" block mx-auto w-fit">
                    <svg
                      aria-hidden="true"
                      className="w-8 h-8 mr-2 text-gray-200 animate-spin fill-blue-600"
                      viewBox="0 0 100 101"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                        fill="currentColor"
                      />
                      <path
                        d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                        fill="currentFill"
                      />
                    </svg>
                    <span className="sr-only">Loading...</span>
                  </div>
                </>
              </Listbox.Option>
            )}
          </Listbox.Options>
        </Transition>
      </div>
    </Listbox>
  );
}
