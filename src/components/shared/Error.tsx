import React from 'react';

type ErrorMessageProps = {
  id: string;
  message?: string;
  touched?: boolean;
};

const ErrorMessageComponent: React.FC<ErrorMessageProps> = ({
  id,
  message,
  touched,
}) => {
  // console.log('Rendering ErrorMessage:', { id, message, touched });

  if (!touched || !message)
    return (
      <span data-testid={id} className="invisible">
        {'message'}
      </span>
    );

  return (
    <span data-testid={id} className="text-red-600">
      {message}
    </span>
  );
};

const ErrorMessage = React.memo(ErrorMessageComponent);

export default ErrorMessage;
