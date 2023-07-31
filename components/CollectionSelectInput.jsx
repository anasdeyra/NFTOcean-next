import { useState } from "@thirdweb-dev/react";
import { Listbox } from "@headlessui/react";

export default function CollectionSelectInput({ data }) {
  return (
    <Listbox value={collection} onChange={setSelectedPerson}>
      <Listbox.Button>{collection.name}</Listbox.Button>
      <Listbox.Options>
        {data.map((collection, i) => (
          <Listbox.Option key={i} value={person}></Listbox.Option>
        ))}
      </Listbox.Options>
    </Listbox>
  );
}
