import './Box.css'

interface Props {
    children: React.ReactNode;
    onClick?: () => void;
}

const Box = ({children, onClick,}: Props) => {  
  return (
    <div className="box border border-1 border-secondary bg-body-secondary rounded p-3" onClick={onClick}>
        {children}
    </div>
  )
}

export default Box