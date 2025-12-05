import { Pagination as PaginationBoostrap } from "react-bootstrap";

interface Props {
  pageNumber: number;
  maximumPageSize: number;
  onChangeNumber?: (e: number) => void;
}

const Pagination = ({ pageNumber, maximumPageSize, onChangeNumber }: Props) => {
  if (maximumPageSize <= 1 ) return;

  const minimumPage = Math.max(pageNumber - 3, 1);
  const maximumPage = Math.min(pageNumber + 3, maximumPageSize);

  const getPagesItems = () => {
    const pagesItems = [];

    for (let i = minimumPage; i <= maximumPage; i++) {
      if (i != pageNumber) {
        pagesItems.push(
          <PaginationBoostrap.Item onClick={() => onChangeNumber?.(i)} key={i}>
            {i}
          </PaginationBoostrap.Item>
        );
        continue;
      }

      if (i == pageNumber) {
        pagesItems.push(
          <PaginationBoostrap.Item active key={i}>
            {i}
          </PaginationBoostrap.Item>
        );
        continue;
      }
    }

    return pagesItems;
  };
  return (
    <>
      <PaginationBoostrap>
        <PaginationBoostrap.First
          disabled={pageNumber == 1}
          onClick={() => onChangeNumber?.(1)}
        />
        <PaginationBoostrap.Prev
          disabled={pageNumber == 1}
          onClick={() => onChangeNumber?.(pageNumber--)}
        />
        {getPagesItems()}
        <PaginationBoostrap.Next
          disabled={pageNumber >= maximumPage}
          onClick={() => onChangeNumber?.(pageNumber++)}
        />
        <PaginationBoostrap.Last
          disabled={pageNumber >= maximumPage}
          onClick={() => onChangeNumber?.(maximumPageSize)}
        />
      </PaginationBoostrap>
    </>
  );
};

export default Pagination;
