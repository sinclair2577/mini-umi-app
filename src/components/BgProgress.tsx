import React from 'react';

interface BgProgressProps extends React.ComponentProps<'progress'> {
  rate: string;
}

const BgProgress = (props: BgProgressProps) => {
  const { rate, children } = props;
  return (
    <div className="relative left-0 right-0 bg-[#00996B] flex justify-center items-center w-[200px] max-w-full h-10">
      <div className="absolute inset-0  bg-green-200 "></div>
      <div
        className="absolute inset-y-0 left-0 bg-[#00996B] transition-all duration-300 ease-out"
        style={{ width: rate }}
      ></div>
      {children}
    </div>
  );
};

export default BgProgress;
