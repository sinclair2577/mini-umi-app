import { CircleX, TextAlignJustify } from 'lucide-react';
import React, { useState } from 'react';

interface Props {
  children: React.ReactElement;
}

const NavBar = ({ children }: Props) => {
  const [isShowNav, setIsShowNav] = useState(false);

  // 处理导航打开和关闭
  const handleOpenNav = () => {
    setIsShowNav((prev) => !prev);
  };
  return (
    <div>
      <div
        className={`bg-red-400 w-[200px] h-[200px] relative rounded-full -translate-x-1/2 -translate-y-1/2 transition duration-300 ease ${
          isShowNav ? '-rotate-90' : 'rotate-0'
        }`}
      >
        <button
          className="absolute w-1/2 h-1/2 left-0 bottom-0 flex justify-center items-center rotate-90  text-white"
          onClick={handleOpenNav}
        >
          <CircleX className="size-8 " />
        </button>
        <button
          className="absolute w-1/2 h-1/2 right-0 bottom-0 flex justify-center items-center text-white"
          onClick={handleOpenNav}
        >
          <TextAlignJustify className="size-8  " />
        </button>
      </div>
      <main className="flex justify-center items-center ">{children}</main>
    </div>
  );
};

export default NavBar;
