interface ISuccessResponse<T = unknown> {
  status: 'success';
  message: string;
  data?: T;
}

interface IErrorResponse {
  status: 'error';
  error: {
    statusCode: number;
    message: string;
    details?: Record<string, string[]>;
  };
}

const getSuccessRes = <T>(message: string, data?: T): ISuccessResponse<T> => {
  let res: ISuccessResponse<T> = {
    message,
    status: 'success',
  };
  if (data) res.data = data;

  return res;
};

const getFailureRes = (
  statusCode: number,
  message: string,
  details?: Record<string, string[]>,
): IErrorResponse => {
  const res: IErrorResponse = {
    status: 'error',
    error: {
      message,
      statusCode,
    },
  };
  
  if (details) res.error.details = details;

  return res;
};

export { getSuccessRes, getFailureRes };
