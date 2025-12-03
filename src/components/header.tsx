import React from "react";

export const Header = () => {
  return (
    <header className="border-b p-4 flex justify-end items-center">
      <div className="flex items-center gap-2">
        <span className="font-semibold">Muhammad Fabi…</span>
        <img
          className="w-10 h-10 rounded-full"
          src="https://i.pravatar.cc/300"
          alt="profile"
        />
      </div>
    </header>
  );
};
