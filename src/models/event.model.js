export default class EventModel {
  constructor({ id, title, description, date, location, category, image, link }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.date = date;
    this.location = location;
    this.category = category;
    this.image = image;
    this.link = link;
  }
}

