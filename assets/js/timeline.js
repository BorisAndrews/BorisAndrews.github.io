// Talks timelines: a talk whose <li> carries data-date (YYYY-MM-DD, its first
// day) later than or equal to today is marked "upcoming", and so is a year's
// card when every talk in it is. Done in the browser, so a talk turns into a
// past one by itself once its date has gone by.
document.addEventListener("DOMContentLoaded", function () {
  var today = new Date().toISOString().slice(0, 10);
  document.querySelectorAll(".timeline .card").forEach(function (card) {
    var items = Array.prototype.slice.call(card.querySelectorAll("li"));
    items.forEach(function (li) {
      if (li.dataset.date && li.dataset.date >= today) li.classList.add("upcoming");
    });
    if (items.length && items.every(function (li) { return li.classList.contains("upcoming"); })) {
      card.classList.add("upcoming");
    }
  });
});
