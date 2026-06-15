import { push } from "notivue";

export const errorHandler = (err: Error) => {
  if (typeof err === "object") {
    const errors = new Map<string, Array<string>>(Object.entries(err));
    Array.from(errors.values()).map((value) => {
      value.map((message) => {
        push.error({
          title: "Error",
          message: message,
        });
      });
    });
  } else {
    push.error({
      title: "Error",
      message: err,
    });
  }
};

export default errorHandler;
