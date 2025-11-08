import './SidebarItem.css'

interface Props {
  iconName?: string;
  text?: string;
  active?: boolean;
  onClick?: () => void;
}

const SidebarItem = ({iconName, text, active, onClick}: Props) => {
  const iconClassName = 'me-2 bi bi-' + iconName;
  const divClassName = 'sidebarItem d-flex rounded px-3 py-1 ' + (active ? 'bg-primary text-white' : 'text-body');
  
  return (
    <div className={divClassName} onClick={onClick}> 
      <i className={iconClassName}></i>
      <div className="fw-bold">{text}</div>
    </div>
  )
}

export default SidebarItem