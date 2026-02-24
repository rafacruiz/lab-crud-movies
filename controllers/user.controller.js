import createError from "http-errors";
import Users from "../models/user.model.js";

async function list(req, res) {
    const users = await Users.find();
    res.json(users);
}

async function detail(req, res) {
    const user = await Users.findById(req.params.id);

    if (!user) throw createError(404, 'Not found');

    res.json(user);
}

async function create(req, res) {
    const user = await Users.create(req.body);

    res.status(201).json(user);
}

async function update(req, res) {
    const user = await Users.findById(req.params.id);

    if (!user) throw createError(404, 'Not found');

    Object.assign(user, req.body);
    await user.save();

    res.status(200).json(user);
}

async function remove(req, res) {
    const user = await Users.findByIdAndDelete(req.params.id);

    if (!user) throw createError(404, 'Not found');

    res.status(204).send();
}

export default { list, detail, create, update, delete: remove };