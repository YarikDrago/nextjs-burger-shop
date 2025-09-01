async function getBurger(id) {
  const res = await fetch(`http://localhost:5000/items/${id}`)
  return res.json()
}

const Details = async ({params}) => {
  const burger = await getBurger(params.id)

  return (
    <div>
      <h1>Details</h1>
    </div>
  );
};

export default Details;
