
import { ClipboardPlus } from "lucide-react";

interface Props {
    onClick:() => void;
    className : string;
    disable: boolean
    titlee: string;
    icon: string;
}

const Button = ({onClick, className, disable, titlee, icon}: Props) => {
  return (
    <>
      <button
        title={titlee}
        onClick={onClick}
        disabled={disable}
        className={className}
      >
    {icon}
      </button>
    </>
  );
};

export default Button;
