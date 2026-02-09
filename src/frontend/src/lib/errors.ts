export function normalizeError(error: unknown): string {
  if (typeof error === 'string') {
    return error;
  }

  if (error instanceof Error) {
    // Check for common backend error patterns
    if (error.message.includes('Unauthorized')) {
      return 'You do not have permission to perform this action';
    }
    if (error.message.includes('does not exist')) {
      return 'The requested user or content does not exist';
    }
    if (error.message.includes('already exists')) {
      return 'This action has already been completed';
    }
    if (error.message.includes('hidden')) {
      return 'This profile is private';
    }
    return error.message;
  }

  return 'An unexpected error occurred. Please try again.';
}

