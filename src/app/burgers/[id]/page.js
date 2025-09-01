async function getBurger(id) {
  const res = await fetch(`http://localhost:5000/items/${id}`, {
    cache: "no-store", // to always download a fresh data from the server (not from the cache)
  })
  if (!res.ok) {
    throw new Error('Failed to fetch burger')
  }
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
