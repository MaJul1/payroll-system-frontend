import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import type { Ledger } from "../../types/ledger/ledgerType";
import { baseUrl } from "../baseUrl";
import { getJwtToken } from "../getJwtToken";
import type { ImmutableAdjustments } from "../../types/adjustment/immutableAdjustments";

interface GetLedgerOptions {
  page?: number;
  search?: string;
  filterStartCreationDate?: Date;
  filterEndCreationDate?: Date;
  archived?: boolean;
}

type GetLedgerReturn = {
  page: number;
  maximumPage: number;
  record: Ledger[];
};

export async function GetLedger(options: GetLedgerOptions = {}) {
  const url = new URL(baseUrl + "api/private/ledger/get-all-ledgers");
  url.searchParams.set("Search", options.search ?? "");
  url.searchParams.set("Page", options.page?.toString() ?? "1");
  url.searchParams.set("IsArchived", options.archived ? "true" : "false");

  const urlString = url.toString();

  let result: ApiResponse<GetLedgerReturn> = {
    isSuccessful: false,
    value: {} as GetLedgerReturn,
  };

  await axios
    .get(urlString, {
      headers: {
        Authorization: "Bearer " + getJwtToken(),
      },
    })
    .then((response) => {
      result.value.record = response.data.ledgers.map((ledger: any) => ({
        ...ledger,
        adjustments: MapImmutableAdjustment(ledger.adjustments),
      }));
      result.value.maximumPage = response.data.totalPages;
      result.value.page = response.data.currentPage;
      result.isSuccessful = true;
    })
    .catch((error) => {
      result.error = error;
    });

  return result;
}

function MapImmutableAdjustment(adjustments: any[]): ImmutableAdjustments[] {
  return adjustments.map((adj) => ({
    ...adj,
    type: adj.type === 0 ? "additional" : "deduction",
  }));
}
