import { useEffect, useState } from "react";
import Search from "../../components/Search";
import Select from "../../components/Select";
import type { RecordBatchType } from "../../types/record/RecordBatchType";
import RecordBatchCard from "./RecordBatchCard";
import { GetRecordBatch } from "../../services/RecordApi";
import LoadingFetchingDataMessage from "../../components/LoadingFetchingDataMessage";
import ErrorFetchingDataMessage from "../../components/ErrorFetchingDataMessage";

const RecordBatchCollection = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [yearFilter, setYearFilter] = useState(0);
  const [recordBatches, setRecordBatches] = useState<RecordBatchType[]>([]);
  const [isError, setIsError] = useState(false);

  const fetchData = async () => {
    if (isLoading) return;
    setIsLoading(true);
    setIsError(false);

    const result = await GetRecordBatch({
      year: yearFilter,
      search: searchText,
    });

    if (result.isSuccessful) {
      setRecordBatches(result.value.record);
      setIsLoading(false);
      return;
    } else {
      setIsError(true);
      console.log(result.error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [searchText, yearFilter]);

  return (
    <>
      {isLoading && !isError && (
        <LoadingFetchingDataMessage></LoadingFetchingDataMessage>
      )}
      {!isLoading && !isError && (
        <>
          <div className="d-flex row">
            <div className="col-md-10 col-sm-8">
              <Search
                placeholder="Search name here"
                onSearch={(e) => setSearchText(e)}
                value={searchText}
              ></Search>
            </div>
            <div className="col-md-2 col-sm-4">
              <Select defaultLabel="Select Year"></Select>
            </div>
          </div>
          <div className="row row-cols-5">
            {recordBatches.map((item) => (
              <div className="col">
                <RecordBatchCard data={item} key={item.id}></RecordBatchCard>
              </div>
            ))}
          </div>
        </>
      )}
      {isError && <ErrorFetchingDataMessage></ErrorFetchingDataMessage>}
    </>
  );
};

export default RecordBatchCollection;
