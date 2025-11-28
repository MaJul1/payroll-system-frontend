import axios from "axios";
import type { Adjustment } from "../../types/adjustment/adjustment";
import type { ApiResponse } from "../../types/api/apiResponse";
import { baseUrl } from "../baseUrl";

type FetchAllAdjustmentsOption = {
  search?: string;
  page?: number;
};

type FetchAllAdjustmentsReturn = {
  page: number;
  maximumPage: number;
  result: Adjustment[];
};

export async function fetchAllAdjustmentsWithOptions(
  option: FetchAllAdjustmentsOption
) {
  const url = new URL(
    baseUrl + "api/private/adjustment/get-all-adjustments-with-options"
  );
  const token = localStorage.getItem("JwtToken");
  url.searchParams.set("PageNumber", option.page?.toString() ?? "1");
  url.searchParams.set("Search", option.search ?? "");

  let result: ApiResponse<FetchAllAdjustmentsReturn> = {
    isSuccessful: false,
    value: {
      page: 0,
      maximumPage: 0,
      result: [],
    },
  };

  await axios
    .get(url.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      console.log(response.data);
      result.isSuccessful = true;
      (result.value.page = option.page ?? 1),
        (result.value.maximumPage = response.data.totalPage),
        (result.value.result = response.data.adjustments.map((adj: { type: number; }) => ({
          ...adj,
          type: adj.type === 1 ? "deduction" : "additional",
        })));
    })
    .catch((error) => {
      result.error = error;
    });

  return result;
}
