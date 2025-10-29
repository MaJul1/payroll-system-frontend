import { Button } from "react-bootstrap";

interface Props {
  id?: string;
  onClick?: (id: string) => void;
}

const DeleteButtonIcon = (props: Props) => {

  const handleDelete = () => {
    if (props.onClick) props.onClick(props.id ?? '');
  }

  return (
    <>
      <Button variant='danger' size='sm' onClick={handleDelete}>
        <i className="bi bi-trash"></i>
      </Button>
    </>
  )
}

export default DeleteButtonIcon