import { QueryOptions } from './queryParser';

export function buildUserQuery(options: QueryOptions) {
  const { filters, sort, limit, offset } = options;

  const whereClauses = ['1 = 1'];
  const params: any[] = [];

  // Filtering
  for (const key in filters) {
    whereClauses.push(`${key} LIKE ?`);
    params.push(`%${filters[key]}%`);
  }

  // Sorting
  let orderByClause = '';
  if (sort.length > 0) {
    const orderBy = sort.map((s) => `${s.field} ${s.order}`).join(', ');
    orderByClause = `ORDER BY ${orderBy}`;
  }

  const whereClause = `WHERE ${whereClauses.join(' AND ')}`;

  const sql = `
    SELECT * FROM users
    ${whereClause}
    ${orderByClause}
    LIMIT ? OFFSET ?
  `;

  params.push(limit, offset);

  return { sql, params };
}
