export default class Project {
  constructor({ id, title, description, image, tech, status }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.image = image;
    this.tech = tech;
    this.status = status;
  }
}
