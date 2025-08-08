const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 bg-blue-900 text-white p-4  w-full m-0 top-0 z-50 flex justify-end gap-4">
    {["Home", "About", "Blogs", "Contact"].map((item) => (
      <a key={item} href="#" className=" bg-white text-blue-900 px-2 py-1 rounded hover:opacity-50">{item}</a>
    ))}
  </nav>
);

export default Navbar;
