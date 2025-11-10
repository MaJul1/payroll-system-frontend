import { useEffect, useState } from "react";
import Search from "../../components/Search";
import Select from "../../components/Select";
import type { RecordBatchType } from "../../types/record/RecordBatchType";
import { GetRecordBatch } from "../../services/RecordApi";
import LoadingFetchingDataMessage from "../../components/LoadingFetchingDataMessage";
import ErrorFetchingDataMessage from "../../components/ErrorFetchingDataMessage";
import type { ColumnType } from "../../components/Table";
import Table from "../../components/Table";

const RecordBatchCollection = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [yearFilter, setYearFilter] = useState(0);
  const [recordBatches, setRecordBatches] = useState<RecordBatchType[]>([]);
  const [isError, setIsError] = useState(false);

  const columns : ColumnType[] = [
    {key: 'id', label: 'Id'},
    {key: 'name', label: 'Name'},
    {key: 'recordCount', label: 'Record Count'},
    {key: 'status', label: 'Status'},
    {key: 'dateCreated', label: 'Creation Date'},
  ];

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
          <Table data={recordBatches} columns={columns} keyField="id"></Table>
        </>
      )}
      {isError && <ErrorFetchingDataMessage></ErrorFetchingDataMessage>}
    </>
  );
};

export default RecordBatchCollection;
