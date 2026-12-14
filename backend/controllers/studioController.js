const Studio = require('../models/studioModel');
const Streaming = require('../models/streamingModel');
const { errorHttp } = require('../middlewares/errorHandler');

exports.create = async (req, res) => {
  const { kode, nama } = req.body;
  const studio = await Studio.create({ kode, nama });
  res.status(201).json(studio);
};

exports.getAll = async (req, res) => {
  res.json(await Studio.find());
};

exports.update = async (req, res) => {
  const { kode, nama } = req.body;
  const studio = await Studio.findByIdAndUpdate(
    req.params.id,
    { kode, nama },
    { returnDocument: 'after', runValidators: true }
  );
  if (!studio) throw errorHttp(404, 'Data tidak ditemukan');
  res.json(studio);
};

exports.remove = async (req, res) => {
  const studio = await Studio.findById(req.params.id);
  if (!studio) throw errorHttp(404, 'Data tidak ditemukan');

  if (await Streaming.exists({ studioId: studio._id })) {
    throw errorHttp(409, 'Studio masih digunakan oleh data serial');
  }

  await studio.deleteOne();
  res.status(204).send();
};
