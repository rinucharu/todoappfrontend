import { serverURL } from "./baseUrl";
import commonApi from "./commonApi";

export const createTodo = async (reqbody) => {
  await commonApi("post", serverURL+"todoDatas" , reqbody);
};
