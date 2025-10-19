interface Props {
  totalPages: number;
  currentPage: number;
  onClickRight?: () => void;
  onClickLeft?: () => void;
}

const PaginationButton = ({ totalPages, currentPage, onClickRight, onClickLeft }: Props) => {
  
    let rightButtonClass = "btn btn-primary btn-sm";
    let leftButtonClass = "btn btn-primary btn-sm me-1";

    if (currentPage >= totalPages) {
        rightButtonClass += " disabled";
    }

    if (currentPage <= 1) {
        leftButtonClass += " disabled";
    }

    return (
    <>
      <span className="me-2 fw-light fs-6">
        Page: {currentPage} / {totalPages}
      </span>
      <a href="#" className={leftButtonClass} onClick={onClickLeft}>
        <i className="bi bi-arrow-left"></i>
      </a>
      <a href="#" className={rightButtonClass} onClick={onClickRight}>
        <i className="bi bi-arrow-right"></i>
      </a>
    </>
  );
};

export default PaginationButton;
