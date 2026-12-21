import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import test from 'node:test';

const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
const team = read('src/data/team.json');
const partners = read('src/data/partners.json');
const robots = read('src/data/robots.json');
const rescuePhotos = read('src/data/rescuePhotos.json');
const images = read('src/generated/images.json');

const members = team.departments.flatMap((d) => d.members);

function assertPicture(key, owner) {
  assert.ok(images[key], `${owner}: media/${key} does not exist. Check the file name.`);
  for (const width of images[key].widths) {
    assert.ok(existsSync(`static/img/gen/${key}-${width}.webp`), `${key}: ${width}px version missing`);
  }
}

test('every member has a name, a role, and a photo that exists or is marked TODO', () => {
  for (const {name, role, photo} of members) {
    assert.ok(name?.trim(), 'a member has no name');
    assert.ok(role?.trim(), `${name} has no role`);
    assert.ok(photo, `${name} has no photo field. Use "TODO" if there is no photo yet.`);
    if (photo !== 'TODO') assertPicture(`team/${photo}`, name);
  }
  if (team.groupPhoto !== 'TODO') assertPicture(`photos/${team.groupPhoto}`, 'Group photo');
});

test('no member is listed twice', () => {
  const names = members.map((m) => m.name);
  assert.deepEqual(names, [...new Set(names)]);
});

test('every partner has a name, an https link, a contribution and a logo that exists', () => {
  for (const {name, url, logo, contribution} of partners) {
    assert.ok(name?.trim(), 'a partner has no name');
    assert.equal(new URL(url).protocol, 'https:', `${name}: link must start with https://`);
    assert.ok(contribution?.trim(), `${name} has no contribution: the short line under the logo`);
    assertPicture(`partners/${logo}`, name);
  }
});

test('every robot has an image with alt text and at most three key points', () => {
  for (const robot of robots) {
    assertPicture(`robots/${robot.image}`, robot.name);
    assert.ok(robot.alt?.trim(), `${robot.name} has no alt text`);
    const points = robot.points.length;
    assert.ok(points >= 1 && points <= 3, `${robot.name} has ${points} key points`);
  }
});

test('every RoboCup Rescue photo exists, has alt text and a caption, and credits its photographer', () => {
  for (const {image, alt, caption, credit, source} of rescuePhotos) {
    assertPicture(`rescue/${image}`, 'RoboCup Rescue section');
    assert.ok(alt?.trim(), `${image} has no alt text`);
    assert.ok(caption?.trim(), `${image} has no caption`);
    assert.ok(credit?.trim(), `${image} has no credit: the name of the photographer`);
    assert.equal(new URL(source).protocol, 'https:', `${image}: source must link to the original photo`);
  }
});
