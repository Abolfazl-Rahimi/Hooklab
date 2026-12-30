import winston, { error } from "winston";
import createDebug from "debug";
const debug = createDebug("hooklab:logging-section");

export default function () {
  winston.add(new winston.transports.File({ filename: "error.log" }));
  process.on("uncaughtException", (ex) => {
    debug(ex.message);
    winston.error(ex.message, { stack: ex.stack });
    process.exit(1);
  });
  process.on("unhandledRejection", (ex: Error) => {
    debug(ex.message);
    winston.error(ex.message, { stack: ex.stack });
    process.exit(1);
  });
}


