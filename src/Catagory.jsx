export default function Catagory({ finalCatagory, setcat }) {
  let cat = finalCatagory.map((item) => {
    return (
      <li
        onClick={() => setcat(item.slug)}
        key={item.slug}
        className="cursor-pointer bg-gray-400 p-2 text-lg font-[300] mb-2"
      >
        {item.name}
      </li>
    );
  });
  return (
    <div>
      <h3 className="text-2xl font-[500] p-1"> Product catagory</h3>
      <ul>{cat}</ul>
    </div>
  );
}
