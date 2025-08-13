"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteMulti = exports.deleted = exports.edit = exports.createPost = exports.changeMultiPatch = exports.changeStatus = exports.detail = exports.index = void 0;
const task_model_1 = require("../../models/task.model");
const pagination_helper_1 = __importDefault(require("../../helpers/pagination.helper"));
const search_1 = __importDefault(require("../../helpers/search"));
const index = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const find = {
        deleted: false,
    };
    if (req.query.status) {
        find.status = req.query.status.toString();
    }
    const sort = {};
    if (req.query.sortKey && req.query.sortValue) {
        sort[`${req.query.sortKey}`] = req.query.sortValue;
    }
    const countTasks = yield task_model_1.Task.countDocuments(find);
    const pagination = (0, pagination_helper_1.default)({
        currentPage: 1,
        limitItems: 4,
    }, req.query, countTasks);
    const objectSearch = (0, search_1.default)(req.query);
    if (objectSearch.regex) {
        find.title = objectSearch.regex;
    }
    const tasks = yield task_model_1.Task.find(find)
        .limit(pagination.limitItems)
        .skip(pagination.skip)
        .sort(sort);
    res.json(tasks);
});
exports.index = index;
const detail = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const task = yield task_model_1.Task.findOne({
        _id: id,
        deleted: false,
    });
    res.json(task);
});
exports.detail = detail;
const changeStatus = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        const status = req.body.status;
        yield task_model_1.Task.updateOne({
            _id: id,
        }, {
            status: status,
        });
        res.json({
            message: "Cập nhật dữ liệu thành công!",
        });
    }
    catch (error) {
        res.json({
            message: "Not Found",
        });
    }
});
exports.changeStatus = changeStatus;
const changeMultiPatch = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const status = req.body.status;
    const ids = req.body.ids;
    yield task_model_1.Task.updateMany({
        _id: { $in: ids },
    }, {
        status: status,
    });
    res.json({
        code: "success",
        message: "Thành công!",
    });
});
exports.changeMultiPatch = changeMultiPatch;
const createPost = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const task = new task_model_1.Task(data);
    yield task.save();
    res.json({
        code: "success",
        message: "Tạo công việc thành công!",
        data: task,
    });
});
exports.createPost = createPost;
const edit = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    yield task_model_1.Task.updateOne({
        _id: id,
    }, data);
    res.json({
        code: "success",
        message: "Cập nhật công việc thành công!",
    });
});
exports.edit = edit;
const deleted = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        yield task_model_1.Task.updateOne({ _id: id }, {
            deleted: true,
            deletedAt: new Date(),
        });
        res.json({
            code: 200,
            message: "Xóa thành công!",
        });
    }
    catch (error) {
        res.json({
            code: 400,
            message: "Lỗi!",
        });
    }
});
exports.deleted = deleted;
const deleteMulti = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const ids = req.body.ids;
    yield task_model_1.Task.updateMany({
        _id: { $in: ids },
    }, {
        deleted: true,
    });
    res.json({
        code: "success",
        message: "Xóa thành công!",
    });
});
exports.deleteMulti = deleteMulti;
