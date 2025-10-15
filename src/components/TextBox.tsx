interface Props {
    type: string;
    label: string;
    placeholder: string;
    onChange: (value: string) => void;
}

const TextBox = ({type, label, placeholder, onChange} : Props) => {
  return (
    <div>
        <label htmlFor={label} className="form-label">{label}</label>
        <input type={type} id={label} className="form-control" placeholder={placeholder} onChange={(e) => onChange(e.target.value)}/>
    </div>
  )
}

export default TextBox