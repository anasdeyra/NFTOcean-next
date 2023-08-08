import { useEffect, useState } from "react";
import CollectionGridItem from "../Marketplace/collection/CollectionGridItem";
import axios from "axios";
import Loader from "../Loader";

export default function UserCollections({ user }) {
  const [collections, setCollections] = useState();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`/api/getUserCollections?address=${user.address}`)
      .then(({ data }) => {
        setCollections(data);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  if (isLoading)
    return (
      <div className="w-fit mx-auto tab-pane fade tb_grid_aut show" id="owned">
        <Loader size={48} />
      </div>
    );

  if (collections.length === 0)
    return (
      <h2 className="mx-auto w-fit tab-pane fade tb_grid_aut show" id="owned">
        This user have 0 collections!
      </h2>
    );

  return (
    <div className="tab-pane fade tb_grid_aut" id="collections">
      <div className="row row-cols-lg-3 row-cols-sm-2 row-cols-1 gy-4">
        {collections.map(({ coverImage, img1, img2, name, address }, i) => (
          <CollectionGridItem
            key={i}
            title={name}
            pic={user.image}
            coverImage={coverImage}
            img1={img1}
            img2={img2}
            author={user.name}
            address={address}
          />
        ))}
      </div>
    </div>
  );
}
