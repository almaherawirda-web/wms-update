import type { Options } from "@/core/types";

export interface ApiParams {
  length: number;
  page: number;
  sort: string;
  sort_column: string;
  is_active: boolean;
}

export const transformOptionsToParams = (options: Options): ApiParams => {
  return <ApiParams>{
    page: options.page,
    length: options.length,
    sort: options.sort,
    sort_column: options.sortColumn,
    is_active: options.isActive,
  };
};
