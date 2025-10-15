type ButtonType = "button" | "reset" | "submit";

interface Props {
  name: string;
  color: string;
  type?: ButtonType;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

function Button({ name, type, onClick, color }: Props) {
  return (
      <button className={"btn btn-" + color} type={type} onClick={onClick}>
        {name}
      </button>
  );
}

export default Button;
