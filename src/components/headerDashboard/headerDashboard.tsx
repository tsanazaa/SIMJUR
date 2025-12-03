import React from "react";

export const Header = () => {
  return (
    <div className="h-20 border-b bg-white flex items-center justify-end px-10">
      <div className="flex items-center space-x-3">
        <img
          src="https://ui-avatars.com/api/?name=User"
          alt="profile"
          className="w-10 h-10 rounded-full"
        />
        <p className="font-semibold">MUHAMMAD FADHIL</p>
      </div>
    </div>
  );
};
