export default class EventModel {
  constructor({ id, title, description, date, location, category, image }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.date = date;
    this.location = location;
    this.category = category;
    this.image = image;
  }
}
