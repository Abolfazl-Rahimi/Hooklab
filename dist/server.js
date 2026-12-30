import "dotenv/config";
import app from "./app.js";
import CreateDebug from "debug";
const debug = CreateDebug("hooklab:server");
const debugDB = CreateDebug("hooklab:databse");
import db from "./config/database.js";
import setupassociation from "./config/associations.js";
import logging from "./config/logging.js";
const PORT = process.env.PORT;
async function startServer() {
    try {
        await db.authenticate();
        setupassociation();
        await db.sync({ alter: true });
        debugDB("connected to database");
        app.listen(PORT, () => {
            debug(`Server listening on port ${PORT}`);
        });
        logging();
    }
    catch (err) {
        console.error(err);
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=server.js.map