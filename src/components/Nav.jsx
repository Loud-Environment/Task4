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
        className="font-semibold uppercase flex gap-2 justify-center items-center border-3 border-stanley-light rounded-sm enabled:hover:border-3 enabled:hover:border-stanley-gold enabled:active:border-3 enabled:active:border-stanley-gold disabled:opacity-50 enabled:cursor-pointer"
      >
        Settings <IoSettings className="" />
      </button>
    </nav>
  );
}
