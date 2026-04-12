require("dotenv").config();
const { app } = require("../src/app");

const port = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Server running on http://localhost:${port}`);
  });
}

module.exports = app;
