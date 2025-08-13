"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const paginationHelper = (pagination, query, countProducts) => {
    if (query.page) {
        pagination.currentPage = parseInt(query.page);
    }
    if (query.limit) {
        pagination.limitItems = parseInt(query.limit);
    }
    pagination.skip = (pagination.currentPage - 1) * pagination.limitItems;
    const totalPage = Math.ceil(countProducts / pagination.limitItems);
    pagination.totalPage = totalPage;
    return pagination;
};
exports.default = paginationHelper;
