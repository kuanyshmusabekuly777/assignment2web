const Profile = require('../models/profileModel');

// Take only the known fields, so a client cannot set "id" or add extra ones.
function pickFields(body) {
  return {
    name: body.name.trim(),
    email: body.email.trim(),
    professionalTitle: body.professionalTitle.trim(),
    biography: body.biography.trim(),
    skills: body.skills || [],
  };
}

function notFound(id) {
  const err = new Error(`Profile with id ${id} not found`);
  err.status = 404;
  return err;
}

function getAllProfiles(req, res) {
  res.status(200).json(Profile.findAll());
}

function getProfileById(req, res) {
  const profile = Profile.findById(Number(req.params.id));
  if (!profile) throw notFound(req.params.id);
  res.status(200).json(profile);
}

function createProfile(req, res) {
  const profile = Profile.create(pickFields(req.body));
  res.status(201).json(profile);
}

function updateProfile(req, res) {
  const profile = Profile.update(Number(req.params.id), pickFields(req.body));
  if (!profile) throw notFound(req.params.id);
  res.status(200).json(profile);
}

function deleteProfile(req, res) {
  const profile = Profile.remove(Number(req.params.id));
  if (!profile) throw notFound(req.params.id);
  res.status(200).json({ message: 'Profile deleted', profile });
}

module.exports = { getAllProfiles, getProfileById, createProfile, updateProfile, deleteProfile };
