import { useEffect, useState } from "react";
import { Button, Spinner } from "react-bootstrap"

interface Props {
  children?: React.ReactNode;
  isLoading?: boolean;
  onClick?: () => void;
}


const LoadingButton = ({ children, isLoading, onClick}: Props) => {
  const content = isLoading ? <Spinner animation="border" role="status" size="sm" /> : children;

  return (
    <Button variant="primary" onClick={onClick}>
      {content}
    </Button>
  )
}

export default LoadingButton