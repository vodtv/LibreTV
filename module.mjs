// @ts-check
import { appRoot } from "@prisma/composer";
import libretvService from "./service.mjs";

export default appRoot("libretv-2", ({ provision }) => {
  provision(libretvService);
});
