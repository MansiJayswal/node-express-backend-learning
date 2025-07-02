export type SortField = { field: string; order: 'asc' | 'desc' };

export type QueryOptions = {
  page: number;
  limit: number;
  offset: number;
  sort: SortField[];
  filters: Record<string, string>;
};

export function parseQueryParams(query: any): QueryOptions {
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const offset = (page - 1) * limit;

  const sort: SortField[] = [];
  if (query.sort) {
    const sortParts = query.sort.split(',');
    for (const part of sortParts) {
      const [field, order] = part.split(':');
      if (field) {
        sort.push({ field, order: order === 'asc' ? 'asc' : 'desc' });
      }
    }
  }

  // Extract filters
  const { page: _, limit: __, sort: ___, ...filters } = query;

  return { page, limit, offset, sort, filters };
}
