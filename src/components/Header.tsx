import darkSun from "../assets/images/icon-sun-dark.svg";
import darkMoon from "../assets/images/icon-moon-dark.svg";

export default function Header() {
  return (
    <header className="p-6">
      <nav className="flex justify-end gap-2 items-center">
        <img src={darkSun} alt="Light Mode Icon" className="w-4" />
        <input
          className=" appearance-none  relative w-8 h-5 bg-toggle rounded-full before:absolute before:w-3 before:h-3 before:bg-white before:rounded-full before:top-1/2 before:left-1 before:-translate-y-1/2 before:transition transform checked:before:translate-x-3"
          type="checkbox"
        />
        <img src={darkMoon} alt="Dark Mode Icon" className="w-4" />
      </nav>
    </header>
  );
}
