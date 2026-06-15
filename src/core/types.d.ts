export interface Options {
  page: number;
  length: number;
  sort: "asc" | "desc";
  sortColumn?: string;
  search?: string | undefined;
  isActive?: boolean | undefined;
}
