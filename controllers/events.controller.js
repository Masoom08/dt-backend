const { ObjectId } = require('mongodb');
const { getDB } = require('../config/db');

exports.createEvent = async (req, res) => {
  const db = getDB();

  const event = {
    type: "event",
    uid: 18,
    name: req.body.name,
    tagline: req.body.tagline,
    schedule: new Date(req.body.schedule),
    description: req.body.description,
    files: req.file ? { image: req.file.path } : {},
    moderator: req.body.moderator,
    category: req.body.category,
    sub_category: req.body.sub_category,
    rigor_rank: parseInt(req.body.rigor_rank),
    attendees: []
  };

  const result = await db.collection('events').insertOne(event);
  res.status(201).json({ event_id: result.insertedId });
};

exports.getEvents = async (req, res) => {
  const db = getDB();

  if (req.query.id) {
    const event = await db.collection('events').findOne({
      _id: new ObjectId(req.query.id)
    });
    return res.json(event);
  }

  const limit = parseInt(req.query.limit) || 5;
  const page = parseInt(req.query.page) || 1;

  const events = await db.collection('events')
    .find()
    .sort({ schedule: -1 })
    .skip((page - 1) * limit)
    .limit(limit)
    .toArray();

  res.json(events);
};

exports.updateEvent = async (req, res) => {
  const db = getDB();

  const updateData = {
    ...req.body
  };

  if (req.file) {
    updateData.files = { image: req.file.path };
  }

  await db.collection('events').updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: updateData }
  );

  res.json({ message: 'Event updated' });
};

exports.deleteEvent = async (req, res) => {
  const db = getDB();

  await db.collection('events').deleteOne({
    _id: new ObjectId(req.params.id)
  });

  res.json({ message: 'Event deleted' });
};
