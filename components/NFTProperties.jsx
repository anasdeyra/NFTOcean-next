import { useState } from "react";
import { useForm } from "react-hook-form";
import { FiX } from "react-icons/fi";

export default function NFTProperties({
  handleProperties,
  close,
  defaultProperties,
}) {
  const { setValue, handleSubmit, register } = useForm();

  const [properties, setProperties] = useState(defaultProperties);

  const onSubmit = (data) => {
    setProperties((p) => {
      const _p = [...p];
      _p.push(data);
      return _p;
    });
    setValue("value", "");
    setValue("name", "");
  };
  return (
    <div>
      <div className="mt-6">
        <p className="dark:text-jacarta-300 mb-8">
          Item Properties show up underneath your item, are clickable, and can
          be filtered in your collection&apos;s sidebar.
        </p>

        {properties.map(({ name, value }, i) => (
          <div key={i} className="relative my-3 gap-2 flex ">
            <div className="flex-1">
              <input
                disabled
                type="text"
                value={`${name}: ${value}`}
                className="dark:bg-jacarta-700 px-4 dark:border-jacarta-600 focus:ring-accent border-jacarta-100 dark:placeholder-jacarta-300 h-12 w-full border border-r-0 focus:ring-inset"
              />
            </div>

            <button
              onClick={() => {
                setProperties((p) => {
                  const _p = [...p];
                  _p.splice(i, 1);
                  return _p;
                });
              }}
              type="button"
              className="w-12 rounded-lg border text-red-400 bg-white"
            >
              <FiX size={24} />
            </button>
          </div>
        ))}

        <div className="relative mb-3 mt-8 gap-3 flex items-center">
          <div className="flex-1">
            <label className=" font-display text-jacarta-700 mb-1 block text-base font-semibold ">
              Type
            </label>
            <input
              {...register("name")}
              type="text"
              className="rounded-l-lg dark:bg-jacarta-700 px-4 dark:border-jacarta-600 focus:ring-accent border-jacarta-100 dark:placeholder-jacarta-300 h-12 w-full border border-r-0 focus:ring-inset "
              placeholder="Character"
            />
          </div>

          <div className="flex-1">
            <label className="font-display text-jacarta-700 mb-1 block text-base font-semibold ">
              Name
            </label>
            <input
              {...register("value")}
              type="text"
              className="dark:bg-jacarta-700 px-4 dark:border-jacarta-600 focus:ring-accent border-jacarta-100 dark:placeholder-jacarta-300 h-12 w-full rounded-r-lg border focus:ring-inset "
              placeholder="Male"
            />
          </div>
        </div>

        <button
          style={{ borderRadius: 8 }}
          type="button"
          className="btn-pill-v2 border justify-center rounded-lg w-full"
          onClick={handleSubmit(onSubmit)}
        >
          {properties.length > 0 ? "Add More" : "Add a property"}
        </button>
      </div>
      {/* <!-- end body --> */}

      <button
        type="button"
        onClick={() => {
          handleProperties(properties);
          close();
        }}
        className="submit-v2 mt-4"
      >
        Save
      </button>
    </div>
  );
}
