
module.exports = function (req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHour) {
    next(); // Allow access
  } else {
    res.send('<h1>⏳ Sorry, this site is only available during working hours (Mon–Fri, 9am–5pm).</h1>');
  }
};
