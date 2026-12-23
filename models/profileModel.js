const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, '..', 'data', 'profiles.json');

function read() {
  return JSON.parse(fs.readFileSync(FILE, 'utf8'));
}

function write(profiles) {
  fs.writeFileSync(FILE, JSON.stringify(profiles, null, 2) + '\n');
}

function findAll() {
  return read();
}

function findById(id) {
  return read().find((p) => p.id === id);
}

function create(data) {
  const profiles = read();
  const id = Math.max(0, ...profiles.map((p) => p.id)) + 1;
  const profile = { id, ...data };
  profiles.push(profile);
  write(profiles);
  return profile;
}

function update(id, data) {
  const profiles = read();
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return undefined;
  profiles[index] = { id, ...data };
  write(profiles);
  return profiles[index];
}

function remove(id) {
  const profiles = read();
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return undefined;
  const [removed] = profiles.splice(index, 1);
  write(profiles);
  return removed;
}

module.exports = { findAll, findById, create, update, remove };
