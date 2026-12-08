/* CMS and inbox collections (formerly Firestore). Documents are free-form, and
   _id is a string so that imported Firestore ids, and the URLs using them, keep working. */
const mongoose = require('mongoose');

const define = (name, collection) => {
  const schema = new mongoose.Schema(
    { _id: { type: String, default: () => new mongoose.Types.ObjectId().toString() } },
    { strict: false, timestamps: true, versionKey: false, minimize: false, collection }
  );
  return mongoose.model(name, schema);
};

module.exports = {
  blogPosts: define('BlogPost', 'blogPosts'),
  jobs: define('Job', 'jobs'),
  serviceProjects: define('ServiceProject', 'serviceProjects'),
  inquiries: define('Inquiry', 'inquiries'),
  jobApplications: define('ApplicationEntry', 'applicationInbox'),
};
