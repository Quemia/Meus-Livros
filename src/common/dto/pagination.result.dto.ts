export class PaginatedResultDto<T> {
  data!: T[];
  meta!: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}
