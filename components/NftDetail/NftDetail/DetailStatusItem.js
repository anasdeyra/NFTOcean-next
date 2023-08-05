const DetailStatusItem = ({ name, value }) => {
  return (
    <div className="col-md-4 col-sm-4 col-6">
      <div className="properties__info">
        <span>{name}</span>
        <h5>{value}</h5>
      </div>
    </div>
  );
};
export default DetailStatusItem;
