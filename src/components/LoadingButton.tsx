import { Button, Spinner } from "react-bootstrap";

interface Props {
  children?: React.ReactNode;
  isLoading?: boolean;
  onClick?: () => void;
  variant?: 'primary' | 'danger'
}

const LoadingButton = ({ children, isLoading, onClick, variant }: Props) => {
  const content = isLoading ? (
    <Spinner animation="border" role="status" size="sm" />
  ) : (
    children
  );

  return (
    <Button variant={variant ?? 'primary'} onClick={onClick}>
      {content}
    </Button>
  );
};

export default LoadingButton;
