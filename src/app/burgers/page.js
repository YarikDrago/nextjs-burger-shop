const Burgers = async () => {
  const res = await fetch('http://localhost:5000/items')
  const data = await res.json()

  console.log("data:", data)

  return (
    <div>
      {/* Наши бургеры */}
      <h1>Our burgers</h1>
    </div>
  );
};

export default Burgers;
