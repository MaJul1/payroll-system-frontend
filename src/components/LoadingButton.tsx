import { Button, Spinner } from "react-bootstrap";

interface Props {
  children?: React.ReactNode;
  isLoading?: boolean;
  onClick?: () => void;
  variant?: 'primary' | 'danger';
  disable?: boolean;
}

const LoadingButton = ({ children, isLoading, onClick, variant, disable }: Props) => {
  const content = isLoading ? (
    <Spinner animation="border" role="status" size="sm" />
  ) : (
    children
  );

  return (
    <Button variant={variant ?? 'primary'} onClick={onClick} disabled={disable}>
      {content}
    </Button>
  );
};

export default LoadingButton;
