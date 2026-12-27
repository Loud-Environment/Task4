import { IoSettings } from "react-icons/io5";

export default function Nav({ setIsSettingsOpen }) {
  return (
    <nav className="p-5 text-stanley-charcoal bg-stanley-light font-roboto flex w-full justify-between">
      <h1 className="font-antonio uppercase tracking-wide text-xl font-bold">
        Rock, Paper... and?
      </h1>
      <button
        onClick={() => {
          setIsSettingsOpen((prev) => (prev = !prev));
        }}
        className="group font-semibold uppercase  border-3 border-stanley-light rounded-sm disabled:opacity-50 enabled:cursor-pointer"
      >
        <span className="flex gap-2 justify-center items-center group-enabled:group-hover:scale-105 group-enabled:group-active:scale-95">
          Settings <IoSettings className="" />
        </span>
      </button>
    </nav>
  );
}
