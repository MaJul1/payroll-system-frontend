import "./SidebarItem.css";

interface Props {
  iconName?: string;
  text?: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

const SidebarItem = ({ iconName, text, active, onClick, className }: Props) => {
  const iconClassName = "me-2 bi bi-" + iconName;
  const divClassName =
    "sidebarItem d-flex rounded ps-1 py-1 " +
    (active ? "bg-primary text-white" : "text-body");

  return (
    <div className={className}>
      <div className={divClassName} onClick={onClick}>
        <i className={iconClassName}></i>
        <div>{text}</div>
      </div>
    </div>
  );
};

export default SidebarItem;
