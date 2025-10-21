import './Box.css'

interface Props {
    children: React.ReactNode;
    onClick?: () => void;
}

const Box = ({children}: Props) => {
  return (
    <div className="box border border-1 border-secondary bg-body-secondary rounded p-3">
        {children}
    </div>
  )
}

export default Box