import Cart from "./Cart";

const Main = () => {
  return (
    <main className="main">
      {Array.from({ length: 12 }).map((_, i) => (
        <Cart key={i} />
      ))}
    </main>
  );
};
export default Main;
