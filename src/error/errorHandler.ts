import type { ErrorInfo } from 'react';

type ErrorContext = {
  info?: ErrorInfo;
  isFatal?: boolean;
  message?: string;
  extra?: Record<string, unknown>;
};

const getGlobalObject = () => globalThis as Record<string, any>;

export const logError = (error: unknown, context: ErrorContext = {}) => {
  const details = {
    ...context.extra,
    info: context.info,
    isFatal: context.isFatal,
    message: context.message,
  };

  if (__DEV__ && console?.tron) {
    console.tron.error?.(error, details);
  }

  console.error('[AppError]', error, details);
};

export const initializeErrorHandling = () => {
  const globals = getGlobalObject();
  const errorUtils = globals.ErrorUtils;
  const defaultHandler = errorUtils?.getGlobalHandler?.();

  errorUtils?.setGlobalHandler?.((error: unknown, isFatal?: boolean) => {
    logError(error, {
      isFatal,
      message: 'Unhandled JS error',
    });

    defaultHandler?.(error, isFatal);
  });

  const rejectionHandler = (event: { reason: unknown }) => {
    logError(event?.reason ?? 'Unhandled promise rejection', {
      message: 'Unhandled promise rejection',
    });
  };

  const addListener = typeof globals.addEventListener === 'function' ? globals.addEventListener.bind(globals) : null;
  const removeListener = typeof globals.removeEventListener === 'function' ? globals.removeEventListener.bind(globals) : null;

  if (addListener && removeListener) {
    addListener('unhandledrejection', rejectionHandler);
  } else if ('onunhandledrejection' in globals) {
    const previous = globals.onunhandledrejection;

    globals.onunhandledrejection = (event: { reason: unknown }) => {
      rejectionHandler(event);
      if (typeof previous === 'function') {
        previous(event);
      }
    };
  }

  return () => {
    if (removeListener) {
      removeListener('unhandledrejection', rejectionHandler);
    }
  };
};
