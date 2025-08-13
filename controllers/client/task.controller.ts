import { Request, Response } from "express";
import { Task } from "../../models/task.model";
import paginationHelper from "../../helpers/pagination.helper";
import searchHelper from "../../helpers/search";

export const index = async (req: Request, res: Response) => {
  interface Find {
    deleted: boolean;
    status?: string;
    title?: RegExp;
  }

  const find: Find = {
    deleted: false,
  };

  if (req.query.status) {
    find.status = req.query.status.toString();
  }

  // Sort
  const sort = {};
  if (req.query.sortKey && req.query.sortValue) {
    sort[`${req.query.sortKey}`] = req.query.sortValue;
  }
  // End Sort

  // Phân trang
  const countTasks = await Task.countDocuments(find);

  const pagination = paginationHelper(
    {
      currentPage: 1,
      limitItems: 4,
    },
    req.query,
    countTasks
  );
  // Hết Phân trang

  // Tìm kiếm
  const objectSearch = searchHelper(req.query);
  
    if (objectSearch.regex) {
      find.title = objectSearch.regex;
    }
  // Hết Tìm kiếm

  const tasks = await Task.find(find)
    .limit(pagination.limitItems)
    .skip(pagination.skip)
    .sort(sort);

  res.json(tasks);
};

export const detail = async (req: Request, res: Response) => {
  const id: string = req.params.id;

  const task = await Task.findOne({
    _id: id,
    deleted: false,
  });

  res.json(task);
};

export const changeStatus = async (req: Request, res: Response) => {
  try {
    const id: string = req.params.id;
    const status: string = req.body.status;

    await Task.updateOne(
      {
        _id: id,
      },
      {
        status: status,
      }
    );

    res.json({
      message: "Cập nhật dữ liệu thành công!",
    });
  } catch (error) {
    res.json({
      message: "Not Found",
    });
  }
};

export const changeMultiPatch = async (req: Request, res: Response) => {
  const status: string = req.body.status;
  const ids: string[] = req.body.ids;

  await Task.updateMany(
    {
      _id: { $in: ids },
    },
    {
      status: status,
    }
  );

  res.json({
    code: "success",
    message: "Thành công!",
  });
};

export const createPost = async (req: Request, res: Response) => {
  const data = req.body;

  // data.createdBy = req.user.id;

  const task = new Task(data);
  await task.save();

  res.json({
    code: "success",
    message: "Tạo công việc thành công!",
    data: task,
  });
};

export const edit = async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;

  await Task.updateOne(
    {
      _id: id,
    },
    data
  );

  res.json({
    code: "success",
    message: "Cập nhật công việc thành công!",
  });
};

export const deleted = async (req, res) => {
  try {
    const id = req.params.id;

    await Task.updateOne(
      { _id: id },
      {
        deleted: true,
        deletedAt: new Date(),
      }
    );

    res.json({
      code: 200,
      message: "Xóa thành công!",
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "Lỗi!",
    });
  }
};

export const deleteMulti = async (req, res) => {
  const ids = req.body.ids;

  await Task.updateMany(
    {
      _id: { $in: ids },
    },
    {
      deleted: true,
    }
  );

  res.json({
    code: "success",
    message: "Xóa thành công!",
  });
};
