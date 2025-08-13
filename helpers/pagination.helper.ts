interface ObjectPagination {
  currentPage: number;
  limitItems: number;
  skip?: number;
  totalPage?: number;
}

const paginationHelper = (pagination: ObjectPagination, query: Record<string, any>, countProducts: number): ObjectPagination => {
  if (query.page) {
    pagination.currentPage = parseInt(query.page);
  }

  if (query.limit) {
    pagination.limitItems = parseInt(query.limit);
  }

  pagination.skip = (pagination.currentPage - 1) * pagination.limitItems;

  //tinh tong so trang
  const totalPage = Math.ceil(countProducts / pagination.limitItems);
  pagination.totalPage = totalPage;

  return pagination;
};

export default paginationHelper;
