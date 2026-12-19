function calcOffset(outer, inner) {
  return (outer - inner) / 2;
}

function isRangeOverlapping(start1, end1, start2, end2) {
  return (start1 <= end2 && start2 <= end1);
}

function checkCollisionRecs(rec1, rec2) {
  return isRangeOverlapping(rec1.x, rec1.x + rec1.width, rec2.x, rec2.x + rec2.width)
    && isRangeOverlapping(rec1.y, rec1.y + rec1.height, rec2.y, rec2.y + rec2.height);
}

function getRandomInRange(range) {
  return Math.random() * (range.max - range.min) + range.min;
}

module.exports = {
  calcOffset,
  isRangeOverlapping,
  checkCollisionRecs,
  getRandomInRange,
};
