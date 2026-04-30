import { DotPulse } from "ldrs/react";
import "ldrs/react/DotPulse.css";

// Default values shown

const Loading = () => {
  return (
    <div className="scxxz">
      <div>
        <DotPulse size="80" speed="1.5" color="#F0345D" />
      </div>
    </div>
  );
};

export default Loading;
